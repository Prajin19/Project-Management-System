import { prisma } from "../src/db.js";

// Returns the project a task belongs to (with members) or null.
const getTaskProject = async (taskId) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) return null;
  return prisma.project.findUnique({
    where: { id: task.projectId },
    include: { members: true },
  });
};

// The team lead and every project member may read and write comments.
const canAccessProject = (project, userId) =>
  project.team_lead === userId || project.members.some((member) => member.userId === userId);

export const addComment = async (req, res) => {
  try {
    const { userId } = await req.auth();
    const { content, taskId } = req.body;

    if (!taskId || !content?.trim()) {
      return res.status(400).json({ message: "Task and comment text are required" });
    }

    const project = await getTaskProject(taskId);
    if (!project) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (!canAccessProject(project, userId)) {
      return res.status(403).json({ message: "You are not member of this project" });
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

    const project = await getTaskProject(taskId);
    if (!project) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (!canAccessProject(project, userId)) {
      return res.status(403).json({ message: "You are not member of this project" });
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
