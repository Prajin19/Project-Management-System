import { test } from "node:test";
import assert from "node:assert/strict";
import { buildTaskUpdate, canCommentOnTask } from "../utils/taskPermissions.js";

const project = { team_lead: "lead", members: [{ userId: "alice" }, { userId: "bob" }] };
const task = { assigneeId: "alice" };
const update = (userId, body) => buildTaskUpdate({ project, task, userId, body });

test("team lead can change any editable field", () => {
  assert.deepEqual(update("lead", { status: "DONE" }).data, { status: "DONE" });
  assert.deepEqual(update("lead", { title: "New", assigneeId: "bob" }).data, { title: "New", assigneeId: "bob" });
  assert.deepEqual(update("lead", { due_date: "2027-01-05" }).data, { due_date: new Date("2027-01-05") });
});

test("team lead cannot assign someone outside the project", () => {
  assert.equal(update("lead", { assigneeId: "mallory" }).error.status, 400);
});

test("assignee can change the status of their own task", () => {
  assert.deepEqual(update("alice", { status: "IN_PROGRESS" }).data, { status: "IN_PROGRESS" });
});

test("assignee cannot change anything but status", () => {
  assert.equal(update("alice", { title: "Changed" }).error.status, 403);
  assert.equal(update("alice", { status: "DONE", priority: "LOW" }).error.status, 403);
  assert.equal(update("alice", { assigneeId: "alice" }).error.status, 403);
});

test("other members and outsiders cannot update the task", () => {
  assert.equal(update("bob", { status: "DONE" }).error.status, 403);
  assert.equal(update("mallory", { status: "DONE" }).error.status, 403);
});

test("invalid status and empty updates are rejected", () => {
  assert.equal(update("alice", { status: "ARCHIVED" }).error.status, 400);
  assert.equal(update("alice", { projectId: "other" }).error.status, 400);
});

test("comments: lead, project members and the task's assignee are allowed", () => {
  assert.equal(canCommentOnTask({ project, task, userId: "lead" }), true);
  assert.equal(canCommentOnTask({ project, task, userId: "bob" }), true);
  assert.equal(canCommentOnTask({ project, task, userId: "alice" }), true);
});

test("comments: an assignee who is not a project member is still allowed on their task", () => {
  const outsiderTask = { assigneeId: "carol" };
  assert.equal(canCommentOnTask({ project, task: outsiderTask, userId: "carol" }), true);
  // ...but only on the task assigned to them
  assert.equal(canCommentOnTask({ project, task, userId: "carol" }), false);
});

test("comments: outsiders and signed-out requests are rejected", () => {
  assert.equal(canCommentOnTask({ project, task, userId: "mallory" }), false);
  assert.equal(canCommentOnTask({ project, task, userId: undefined }), false);
  assert.equal(canCommentOnTask({ project: { team_lead: "lead" }, task: {}, userId: "x" }), false);
});
