## Release overview

DotLn v1.9.2 is a patch for anyone who runs sessions in a repository that has recorded many gates. The prompt hook and the Stop hook tell a session which gates it ran. To do that they parsed the whole gate record at every prompt and every turn's end, and the record grows with every gate. They now open only the gate files written since the session's bound. In the repository this was measured in, with a hot index of 37,103,834 bytes and 3,386 archive files of 581,663,332 bytes, the prompt hook of a session with no dispatch went from a median of 3,792 ms to 185 ms and its Stop hook from 6,985 ms to 195 ms. The lines a session is given keep their form.

## Read before upgrading

The upgrade needs no migration. It adds no command, no record type and no stop, changes no instruction to a session and no authority, and leaves the gate record's files and writers as they were.

- A dispatched session's turn end is not shortened. Its Stop still opens the whole gate record, to find earlier evidence at the current code identity for the completion check and to count complete runs across a resumed phase. In the same repository it took a median of 4,192 ms, and 4,440 ms after the session's own gate. This is follow-up FUP-04959ccf4eefeac9, open for the next planning pass.
- A gate file that cannot be parsed is reported at a prompt only when it was written since the session's bound. An older damaged file is no longer opened for the facts; the readers that open the whole record still meet it.

## Substantive changes

**Session facts at a prompt and at a turn's end.** The hooks take a lower bound for the gate rows they list: the session's dispatch start, or for a session with no dispatch the first row of its journal, or the hook's own time where the journal is empty. They read each gate file's modification time and open the files written no earlier than two seconds before that bound, the hot index first, then keep the rows of the session's order recorded at or after it. The two seconds cover a file system that rounds a file's time down. The Stop hook's prune of a finished session takes the same bound. A session's prompts in the measured repository took 153 to 166 ms before its first gate and 331 to 359 ms after it, when the hot index its gate wrote is read again.

**A turn's end when completion evidence cannot be read.** Where the Stop's completion check cannot collect its evidence, the check now stays pending, the message says the application evidence is unavailable, and the session's facts are still delivered. Before, one advisory took the place of the whole message. The turn is not reported ready for completion.

**The kit guide.** The Discipline section says which gate files a prompt and a Stop open, what makes the facts unavailable, and that a dispatched Stop also consults earlier evidence.

## Progressive polish

Fifteen cases cover the thirteen scenarios of the order's first criterion and the bounded reader on its own. The installed hooks and their manifest are emitted again against the new runtime, the front page and the commands page carry v1.9.2, and the publication source lock, the authority evidence and the decisions index are regenerated.

## Evidence and compatibility

- **Source.** Branch `wo-341` on base `af8b6cada48bece358b0406a036399a12f742e68`, reviewed at code identity `ca33e858ce25cdaa286313774725ba2387308eda028669ec46653665a864e888`. Release close publishes the tag `v1.9.2` from the merged commit.
- **Versions.** The kit goes from v1.9.1 to v1.9.2. The skeleton package goes from 0.99.0 to 0.99.1, and the console package's pin of it follows.
- **Hosts.** The bound applies where the Claude prompt and Stop hooks run. The facts report a Codex session prints builds its scope without the bound and reads the whole record, as before.
- **Verification.** [VER-001](../../verifications/WO-341/VER-001.md) passed with no blocking finding. [FINAL-001](FINAL-001.md) passed and adds no finding. The complete review run passed all 43 required suites at the reviewed identity in 0 h 48 min.
- **Criteria.** Criteria 2 and 3 are met. Criterion 1 is recorded defective, as a contradiction: its thirteen scenarios pass, and its sentence that a turn's end opens only the files written since the bound cannot hold of a dispatched Stop while the order leaves the record's other readers alone. Both reports judge it on their own traces.
- **Known limits.** The figures belong to one repository's record and one machine. How long the host holds a message typed while a hook runs was not measured. A network file system that sets a file's time earlier than a row's recorded time was not probed.
- **Deeper notes.** [The order](../../work-orders/WO-341-a-prompt-reads-no-gate-evidence-older-than-its-session.md), its [decisions](../../evidence/WO-341/decisions.md) and the [hook timings](../../evidence/WO-341/hook-timings.json).
