// The exact prefixes shared by the emitted allow rules, roles and commands.
// A checkout outside the launchpad has no relative rule.
export const PUBLISH_HELPERS = Object.freeze({
  update: "node scripts/launchpad.mjs update --publish",
  planning: "node scripts/refute-plan.mjs publish",
  order: "node scripts/worktree.mjs publish",
});

/** @param {string} order */
export const orderPublish = (order) => `${PUBLISH_HELPERS.order} ${order}`;
