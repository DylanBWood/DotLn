// Child: run one of the two sign-off entry points on a root and report.
const [, , repo, root, which] = process.argv;
const { checkPublicationSignoff, advisePublicationAtStart } = await import(
  `${repo}/scripts/lib/contributions.mjs`
);
try {
  (which === "start" ? advisePublicationAtStart : checkPublicationSignoff)(
    root,
  );
  process.stdout.write("RESULT went on\n");
} catch (error) {
  process.stdout.write(`RESULT refused: ${error.message}\n`);
}
