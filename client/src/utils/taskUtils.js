// A task is overdue when its due date has passed and it is not DONE.
export const isOverdue = (task, now = new Date()) =>
    Boolean(task?.due_date) && new Date(task.due_date) < now && task.status !== "DONE";
