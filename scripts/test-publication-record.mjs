import test from "node:test";
import { publishChangedWord } from "./lib/target-worktree-fixture.mjs";

test("WO-354 criterion 4: publication refuses a changed word", () =>
  publishChangedWord(true));
