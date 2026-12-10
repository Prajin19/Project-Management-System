import { prisma } from "../src/db.js";
import { canCommentOnTask } from "../utils/taskPermissions.js";

// Loads the task and its project (with members). Returns null if either is missing.
const getTaskWithProject = async (taskId) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) return null;
  const project = await prisma.project.findUnique({
    where: { id: task.projectId },
    include: { members: true },
  });
  return project ? { task, project } : null;
};

const NOT_ALLOWED = "Only the team lead, project members and the task's assignee can view or post comments on this task";

export const addComment = async (req, res) => {
  try {
    const { userId } = await req.auth();
    const { content, taskId } = req.body;

    if (!taskId || !content?.trim()) {
      return res.status(400).json({ message: "Task and comment text are required" });
    }

    const found = await getTaskWithProject(taskId);
    if (!found) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (!canCommentOnTask({ ...found, userId })) {
      return res.status(403).json({ message: NOT_ALLOWED });
    }

    const comment = await prisma.comment.create({
      data: { taskId, content: content.trim(), userId },
      include: { user: true },
    });
    res.json({ comment });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.code || error.message });
  }
};

export const getTaskComments = async (req, res) => {
  try {
    const { userId } = await req.auth();
    const { taskId } = req.params;

    const found = await getTaskWithProject(taskId);
    if (!found) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (!canCommentOnTask({ ...found, userId })) {
      return res.status(403).json({ message: NOT_ALLOWED });
    }

    const comments = await prisma.comment.findMany({
      where: { taskId },
      include: { user: true },
      orderBy: { createdAt: "asc" },
    });
    res.json({ comments });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.code || error.message });
  }
};
