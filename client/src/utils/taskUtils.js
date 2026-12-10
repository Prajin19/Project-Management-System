// A task is overdue when its due date has passed and it is not DONE.
export const isOverdue = (task, now = new Date()) =>
    Boolean(task?.due_date) && new Date(task.due_date) < now && task.status !== "DONE";

// People a task can be assigned to: the team lead and the project members.
// The current assignee is kept in the list even if they were removed from the
// project, so the form shows them and the lead can move the task to someone else.
export const getAssigneeOptions = (project, task) => {
    const people = new Map();
    const add = (user, note = "") => {
        if (user?.id && !people.has(user.id)) people.set(user.id, { id: user.id, label: `${user.name || user.email}${note}` });
    };
    add(project?.owner, " (team lead)");
    (project?.members || []).forEach((member) => add(member.user));
    if (task?.assignee && !people.has(task.assignee.id)) add(task.assignee, " (not in project)");
    return [...people.values()];
};
