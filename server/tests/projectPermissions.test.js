import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRemoveProjectMember } from "../utils/projectPermissions.js";

const project = {
  team_lead: "lead",
  members: [{ userId: "lead" }, { userId: "alice" }, { userId: "bob" }],
};
const remove = (userId, memberUserId) => checkRemoveProjectMember({ project, userId, memberUserId });

test("team lead can remove a project member", () => {
  assert.deepEqual(remove("lead", "alice"), { ok: true });
});

test("other members and outsiders cannot remove members", () => {
  assert.equal(remove("alice", "bob").error.status, 403);
  assert.equal(remove("mallory", "bob").error.status, 403);
  assert.equal(remove(undefined, "bob").error.status, 403);
});

test("a member cannot remove themselves through this endpoint", () => {
  assert.equal(remove("alice", "alice").error.status, 403);
});

test("the team lead cannot be removed", () => {
  assert.equal(remove("lead", "lead").error.status, 400);
});

test("removing someone who is not a member returns 404", () => {
  assert.equal(remove("lead", "carol").error.status, 404);
});

test("a member id is required", () => {
  assert.equal(remove("lead", "").error.status, 400);
});
