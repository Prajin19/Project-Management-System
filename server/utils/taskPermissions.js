// Decides who may change which task fields, and builds the Prisma update data.
// Kept free of database calls so the rules can be tested on their own.
//
// - The project's team lead may change every editable field.
// - The task's assignee may change only the status of their own task.
// - Everyone else may change nothing.

export const TASK_STATUSES = ["TODO", "IN_PROGRESS", "DONE"];

// Who may read and post comments on a task: the project's team lead, any
// project member, and the task's own assignee, even if they are not (or no
// longer) a project member. The assignee's access is to this task only.
export const canCommentOnTask = ({ project, task, userId }) =>
  Boolean(userId) &&
  (project.team_lead === userId ||
    task.assigneeId === userId ||
    (project.members || []).some((member) => member.userId === userId));

const LEAD_FIELDS = ["title", "description", "type", "status", "priority", "assigneeId", "due_date"];
const ASSIGNEE_FIELDS = ["status"];

const fail = (status, message) => ({ error: { status, message } });

export const buildTaskUpdate = ({ project, task, userId, body = {} }) => {
  const isLead = project.team_lead === userId;
  const isAssignee = task.assigneeId === userId;

  if (!isLead && !isAssignee) {
    return fail(403, "Only the team lead or the task's assignee can update this task");
  }

  const allowed = isLead ? LEAD_FIELDS : ASSIGNEE_FIELDS;
  const requested = LEAD_FIELDS.filter((field) => body[field] !== undefined);
  const forbidden = requested.filter((field) => !allowed.includes(field));
  if (forbidden.length > 0) {
    return fail(403, `Assignees can only change the status of their own tasks (not: ${forbidden.join(", ")})`);
  }
  if (requested.length === 0) {
    return fail(400, "No task fields to update");
  }

  if (body.status !== undefined && !TASK_STATUSES.includes(body.status)) {
    return fail(400, `Status must be one of ${TASK_STATUSES.join(", ")}`);
  }

  if (body.assigneeId !== undefined) {
    const isProjectPerson =
      body.assigneeId === project.team_lead ||
      (project.members || []).some((member) => member.userId === body.assigneeId);
    if (!isProjectPerson) {
      return fail(400, "Please select a project member as assignee");
    }
  }

  const data = {};
  for (const field of requested) {
    data[field] = field === "due_date" ? new Date(body.due_date) : body[field];
  }
  return { data };
};
