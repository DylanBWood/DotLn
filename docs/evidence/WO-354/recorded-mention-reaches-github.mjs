// Shows that a recorded mention or reference reaches the request as written.
import { readFileSync } from "node:fs";
import { TOOL_ROOT, docPath } from "../../../scripts/lib/config.mjs";
import {
  readForms,
  renderPublication,
} from "../../../scripts/lib/document-forms.mjs";

const forms = readForms(
  readFileSync(docPath(TOOL_ROOT, "control", "document-forms.json"), "utf8"),
);
const commit = "7fd1a60b01f91b314f59955a4e4d4e80d8edf11d";
const cases = [
  {
    field: "before",
    text: "A reviewer who writes @octocat in a text names a person.",
    bare: /(?<!\\)@octocat/u,
    onGitHub: "a mention of that account",
  },
  {
    field: "now",
    text: "The row of #1 and GH-1 stays as written.",
    bare: /(?<!\\)#1\b.*GH-1/u,
    onGitHub: "2 links to the repository's first issue or request",
  },
  {
    field: "example",
    text: "The @param tag is an ordinary word here.",
    bare: /(?<!\\)@param/u,
    onGitHub: "a mention shown as the account spells its name",
  },
  {
    field: "maintainer",
    text: `Commit ${commit} holds the case.`,
    bare: new RegExp(commit, "u"),
    onGitHub: "a link shown as the id's first 7 characters",
  },
];
const control = "The *row* stays as written.";
const record = {
  verdict: "pass",
  criteria: [{ id: "1", judgment: "met" }],
  unread: [],
  publication: {
    title: "A probe of recorded mentions and references",
    ...Object.fromEntries(cases.map(({ field, text }) => [field, text])),
    upgrade: [],
    check: [],
    changed: [],
    open: [],
    substantive: [],
    polish: [control],
  },
};
const request = renderPublication(forms, record, {
  verified: [{ id: "1", judgment: "met" }],
  failures: [],
  retractions: [],
  evidence: "Reviewed.",
  after: "Close.",
})["PR.md"].split("\n");
const notes = renderPublication(forms, record, {
  verified: [],
  failures: [],
  retractions: [],
  evidence: "Reviewed.",
  after: "Close.",
})["RELEASE-NOTES.md"];

console.log(
  `inputs: ${cases.length} texts a reviewer hands over in FINAL-NNN.json, rendered with this checkout's forms`,
);
const controlled = notes.includes("The \\*row\\* stays as written.");
console.log(
  `control: an asterisk is ${controlled ? "escaped" : "NOT escaped"} in the release notes`,
);
let standing = 0;
for (const { field, text, bare, onGitHub } of cases) {
  const line = request.find((candidate) => candidate.endsWith(text));
  const stands = line !== undefined && bare.test(line);
  if (stands) standing += 1;
  console.log(
    `${field}: ${stands ? "reaches the request as written" : "is neutralized or absent"}; GitHub makes it ${onGitHub}`,
  );
  if (line) console.log(`  ${line}`);
}
console.log(
  !controlled
    ? "The control failed; the cases above show nothing."
    : standing
      ? `${standing} of ${cases.length} cases still stand.`
      : "No case stands.",
);
process.exitCode = !controlled ? 2 : standing ? 1 : 0;
