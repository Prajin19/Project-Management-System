import { Inngest } from "inngest";
import { prisma } from "../db.js";
import sendEmail from "../../configs/nodeMailer.js";

// Create an Inngest client
export const inngest = new Inngest({
    id: "project-management-platform-19",
});

// Sync user creation from Clerk
const syncUserCreation = inngest.createFunction(
    {
        id: "sync-user-from-clerk",
        triggers: {
            event: "clerk/user.created",
        },
    },
    async ({ event }) => {
        const { data } = event;

        await prisma.user.create({
            data: {
                id: data.id,
                email: data?.email_addresses?.[0]?.email_address,
                name: `${data?.first_name || ""} ${data?.last_name || ""}`.trim(),
                image: data?.image_url || "",
            },
        });
    }
);

// Sync user deletion from Clerk
const syncUserDeletion = inngest.createFunction(
    {
        id: "delete-user-with-clerk",
        triggers: {
            event: "clerk/user.deleted",
        },
    },
    async ({ event }) => {
        const { data } = event;

        await prisma.user.delete({
            where: {
                id: data.id,
            },
        });
    }
);

// Sync user updates from Clerk
const syncUserUpdation = inngest.createFunction(
    {
        id: "update-user-from-clerk",
        triggers: {
            event: "clerk/user.updated",
        },
    },
    async ({ event }) => {
        const { data } = event;

        await prisma.user.update({
            where: {
                id: data.id,
            },
            data: {
                email: data?.email_addresses?.[0]?.email_address,
                name: `${data?.first_name || ""} ${data?.last_name || ""}`.trim(),
                image: data?.image_url || "",
            },
        });
    }
);

const syncWorkspaceCreation = inngest.createFunction(
    {
        id: "sync-workspace-from-clerk",
        triggers: {
            event: "clerk/organization.created",
        },
    },
    async ({ event }) => {
        const { data } = event;

        await prisma.workspace.create({
            data: {
                id: data.id,
                name: data.name,
                slug: data.slug,
                ownerId: data.created_by,
                image_url: data.image_url,
            },
        });
        await prisma.workspaceMember.create({
            data: {
                userId: data.created_by,
                workspaceId: data.id,
                role: "ADMIN"
            }
        });
    }
);

const syncWorkspaceUpdation = inngest.createFunction(
    {
        id: "update-workspace-from-clerk",  
        triggers: { 
            event: "clerk/organization.updated",
        },
    },
    async ({ event }) => {
        const { data } = event;

        await prisma.workspace.update({
            where: {
                id: data.id,
            },
            data: {
                name: data.name,
                slug: data.slug,
                image_url: data.image_url,
            },
        });
    }
);

const syncWorkspaceDeletion = inngest.createFunction(
    {
        id: "delete-workspace-with-clerk",
        triggers: {
            event: "clerk/organization.deleted",
        },
},
async ({ event }) => {
    const { data } = event;
    await prisma.workspace.delete({
        where: {
            id: data.id,
        },
    });
}
);

const syncWorkspaceMemberCreation = inngest.createFunction(
    {
        id: "sync-workspace-member-from-clerk",
        triggers: {
            event: "clerk/organizationInvitation.accepted",
        },
    },
    async ({ event }) => {
        const { data } = event;

        const role = data.role === "org:admin" ? "ADMIN" : "MEMBER";
        // upsert: GET /api/workspaces may already have synced this membership
        await prisma.workspaceMember.upsert({
            where: {
                userId_workspaceId: { userId: data.user_id, workspaceId: data.organization_id },
            },
            update: { role },
            create: {
                userId: data.user_id,
                workspaceId: data.organization_id,
                role,
            },
        });
    }
);

// Escapes user-entered text before putting it into an HTML email.
const escapeHtml = (value = "") =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const taskEmailBody = (task, origin, { heading, intro, footer }) => {
    const link = origin ? `${origin}/taskDetails?projectId=${task.projectId}&taskId=${task.id}` : "";
    return `<div style="max-width: 600px; font-family: Arial, sans-serif;">
        <h2>Hi ${escapeHtml(task.assignee.name)},</h2>
        <p style="font-size: 16px;">${intro}</p>
        <p style="font-size: 18px; font-weight: bold; color: #007bff; margin: 8px 0;">${escapeHtml(task.title)}</p>
        <div style="border: 1px solid #ddd; padding: 12px 16px; border-radius: 6px; margin-bottom: 30px;">
            <p style="margin: 6px 0;"><strong>Project:</strong> ${escapeHtml(task.project.name)}</p>
            <p style="margin: 6px 0;"><strong>Description:</strong> ${escapeHtml(task.description || "No description")}</p>
            <p style="margin: 6px 0;"><strong>Due Date:</strong> ${new Date(task.due_date).toDateString()}</p>
        </div>
        ${link ? `<a href="${escapeHtml(link)}" style="background-color: #007bff; padding: 12px 24px; border-radius: 5px; color: #fff; font-weight: 600; font-size: 16px; text-decoration: none;">${heading}</a>` : ""}
        <p style="margin-top: 20px; font-size: 14px; color: #6c757d;">${footer}</p>
    </div>`;
};

const sendTaskAssignmentEmail = inngest.createFunction(
    {
        id: "send-task-assignmnet-mail",
        triggers: {
            event: "app/task.assigned",
        },
    },
    async ({ event, step }) => {
        const { taskId, origin } = event.data;

        const task = await step.run("load-task", () =>
            prisma.task.findUnique({
                where: { id: taskId },
                include: { assignee: true, project: true },
            })
        );
        if (!task) return;

        await step.run("send-assignment-mail", () =>
            sendEmail({
                to: task.assignee.email,
                subject: `New Task Assignment in ${task.project.name}`,
                body: taskEmailBody(task, origin, {
                    heading: "View Task",
                    intro: "You've been assigned a new task:",
                    footer: "Please make sure to review and complete it before the due date.",
                }),
            })
        );

        // Wait until the due date (durably, outside this request), then remind
        // the assignee only if the task is still not done.
        if (new Date(task.due_date) > new Date()) {
            await step.sleepUntil("wait-for-the-due-date", new Date(task.due_date));
        }

        const latest = await step.run("check-if-task-is-completed", () =>
            prisma.task.findUnique({
                where: { id: taskId },
                include: { assignee: true, project: true },
            })
        );
        if (!latest || latest.status === "DONE") return;

        await step.run("send-task-reminder-mail", () =>
            sendEmail({
                to: latest.assignee.email,
                subject: `Reminder: "${latest.title}" is due today in ${latest.project.name}`,
                body: taskEmailBody(latest, origin, {
                    heading: "Open Task",
                    intro: "This task is due today and is not marked as done yet:",
                    footer: "If it is already finished, mark it as Done so the team can see it.",
                }),
            })
        );
    }
);

// Export all Inngest functions
export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation,
    syncWorkspaceCreation,
    syncWorkspaceUpdation,
    syncWorkspaceDeletion,
    syncWorkspaceMemberCreation,
    sendTaskAssignmentEmail
];