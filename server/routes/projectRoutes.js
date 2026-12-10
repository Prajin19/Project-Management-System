import express from "express";
import { createProject, updateProject, addMember, removeMember } from "../controllers/projectController.js";

const projectRouter = express.Router();

projectRouter.post('/', createProject);
projectRouter.put('/', updateProject);
projectRouter.post('/:projectId/addMember', addMember);
projectRouter.delete('/:projectId/members/:userId', removeMember);

export default projectRouter;
