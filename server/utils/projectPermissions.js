// Rules for removing a member from a project. Free of database calls so they
// can be tested on their own.
//
// - Only the project's team lead may remove members (same as adding them).
// - The team lead cannot be removed from their own project.
// - The user must currently be a member of the project.

const fail = (status, message) => ({ error: { status, message } });

export const checkRemoveProjectMember = ({ project, userId, memberUserId }) => {
  if (!memberUserId) {
    return fail(400, "Member to remove is required");
  }
  if (project.team_lead !== userId) {
    return fail(403, "Only the team lead can remove members from this project");
  }
  if (memberUserId === project.team_lead) {
    return fail(400, "The team lead can't be removed from the project");
  }
  const isMember = (project.members || []).some((member) => member.userId === memberUserId);
  if (!isMember) {
    return fail(404, "User is not a member of this project");
  }
  return { ok: true };
};
