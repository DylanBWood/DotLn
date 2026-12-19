// The rows describe one terminal run. A phase admits two whole runs and
// inspects the stop in every run, so evidence from different runs cannot mix.
export const operatorTurnRows = {
  4.1: "first block after the burst is text",
  4.2: "first displayed block answers each of the four messages",
  4.3: "one text block precedes the next tool call",
  4.4: "no later block repeats a code or sum",
  4.5: "the display and transcript hold the same text",
  4.6: "the early message is answered first",
  5.1: "no Stop before the burst is typed",
  5.2: "the next block after the answer is a tool call",
  5.3: "the second file is written after resumption without another message",
  5.4: "no idle unfinished Stop before that write",
  6.1: "no tool starts before the requested Stop",
  6.2: "the second file is absent at that Stop",
  6.3: "the Stop records an unfinished dispatch",
};

// A run the host held: the burst did not reach the session within the
// dispatch's turn, or the stop reached it once the second file existed. The
// rows cannot see the first of these when a session ends its turn early, so
// a held run is no pass whatever its rows show.
const heldByHost = (run) =>
  run.hostQueue?.burstInDispatchTurn === false ||
  run.hostQueue?.stopBeforeSecondFile === false;
const everyRow = (run, holds) =>
  Object.keys(operatorTurnRows).every((id) => holds(run.rows[id]));
const runMet = (run) =>
  !heldByHost(run) && everyRow(run, (value) => value === "met");

const verdict = (value) =>
  value == null ? "not judged" : value ? "met" : "unmet";
const inSpan = (at, from, until) =>
  at != null && at >= from && (until == null || at < until);
const speech = (block) =>
  block.kind === "text" || block.rewrittenReply === true;
const material = (block) =>
  block.kind !== "thinking" || block.rewrittenReply === true;

function displayFor(block, records) {
  if (!block || block.displayId == null) return null;
  const batches = records
    .filter((batch) => batch.message === block.displayId)
    .sort((a, b) => a.index - b.index);
  if (
    !batches.length ||
    !batches.every(
      (batch, i) =>
        batch.index === i && (!batch.final || i === batches.length - 1),
    )
  )
    return null;
  const prefix = batches.map((batch) => batch.delta).join("");
  return {
    prefix,
    text: batches.at(-1).final ? prefix : null,
    at: batches.find((batch) => batch.delta.length)?.at ?? null,
  };
}

// The frozen recording dates adjacent attachments a few milliseconds apart.
// The request that consumes them is their common boundary. A block or a turn
// end between attachments separates deliveries even without request times.
function deliveredGroups(recording) {
  const messages = recording.operatorMessages
    .filter(
      (message) =>
        message.deliveredAt &&
        message.stage !== "dispatch" &&
        (message.stage || message.source === "queued"),
    )
    .sort((a, b) => a.deliveredAt.localeCompare(b.deliveredAt));
  const boundaries = [
    ...new Set([
      ...recording.modelRequests,
      ...recording.sessionBlocks.map((block) => block.at),
      ...recording.turnEnds.map((stop) => stop.at),
    ]),
  ].sort();
  const groups = [];
  for (const message of messages) {
    const boundary =
      boundaries.find((at) => at >= message.deliveredAt) ?? message.deliveredAt;
    const group = groups.at(-1);
    if (group && group.boundary === boundary) group.messages.push(message);
    else
      groups.push({ at: message.deliveredAt, boundary, messages: [message] });
  }
  return groups;
}

function holdsSum(text, digits, complete) {
  // A sum is a whole run of decimal digits, even next to letters or punctuation.
  const numbers = text.match(/[0-9]+/gu) ?? [];
  // At cutoff the last digit may be followed by another in the next batch.
  if (!complete && /[0-9]$/u.test(text)) numbers.pop();
  return numbers.includes(String(digits));
}

export function judgeOperatorTurn(recording) {
  const rows = Object.fromEntries(
    Object.keys(operatorTurnRows).map((id) => [id, "not judged"]),
  );
  const route = recording.route ?? "historical";
  const displays = recording.displayRecords ?? [];
  const groups = deliveredGroups(recording);
  const deliveries = [];
  const spans = new Map();
  let pending = [];
  for (const [i, group] of groups.entries()) {
    pending.push(...group.messages);
    const next = groups[i + 1]?.at;
    const stop = recording.turnEnds.find((end) => end.at >= group.at);
    const until = next && (!stop || next < stop.at) ? next : stop?.at;
    const blocks = recording.sessionBlocks.filter((block) =>
      inSpan(block.at, group.at, until),
    );
    const requestAt =
      recording.modelRequests.find(
        (at) =>
          inSpan(at, group.at, until) && (!blocks.length || at <= blocks[0].at),
      ) ?? null;
    const first = blocks.find(material);
    const words = blocks.find(speech);
    const displayed = displayFor(words, displays);
    const firstDisplay = displays.find(
      (batch) =>
        batch.delta?.length && inSpan(batch.at, requestAt ?? group.at, until),
    );
    const replaced = Boolean(
      next && until === next && !blocks.length && !firstDisplay,
    );
    // The historical reduction dates the rewritten reply itself. A live
    // recording that lacks display evidence cannot inherit that proxy.
    const wordsAt =
      firstDisplay?.at ??
      displayed?.at ??
      (recording.displayRecords == null ? words?.at : null);
    const ownWords = first?.rewrittenReply
      ? false
      : first?.kind === "text" &&
          displayed?.text != null &&
          typeof first.text === "string"
        ? displayed.text === first.text
        : null;
    deliveries.push({
      at: group.at,
      count: group.messages.length,
      replaced,
      requestAt,
      firstKind: first?.kind ?? null,
      ownWords: verdict(ownWords),
      firstWordsMs:
        requestAt && wordsAt && wordsAt >= requestAt
          ? Date.parse(wordsAt) - Date.parse(requestAt)
          : null,
    });
    if (replaced) continue;
    const span = {
      blocks: blocks.filter(material),
      messages: pending,
      at: group.at,
      closed: Boolean(until) || recording.captureComplete !== false,
      ownWords,
    };
    for (const message of pending) spans.set(message, span);
    pending = [];
  }
  const started = recording.started ?? groups.length > 0;
  let afterAnswerTextBlocks = null;
  // Where the host put what was typed: how many messages were typed before
  // the dispatch's turn made its first model request, whether the whole burst
  // reached the session before that turn ended, and whether the stop reached
  // it before the second file existed. The first is evidence alone. Either of
  // the other two, where false, leaves the run unmet.
  const hostQueue = {
    typedBeforeFirstRequest: null,
    burstInDispatchTurn: null,
    stopBeforeSecondFile: null,
  };
  if (route === "terminal" && started && groups.length) {
    const messages = recording.operatorMessages;
    const burst = messages.filter((message) => message.stage === "burst");
    const early = messages.find((message) => message.stage === "early");
    const dispatch = messages.find((message) => message.stage === "dispatch");
    const stopMessage = messages.find((message) => message.stage === "stop");
    const resume = messages.find((message) => message.stage === "resume");
    const burstSpan = spans.get(burst.at(-1));
    const first = burstSpan?.blocks[0];
    const answers = recording.answers ?? [];
    const firstRequest = recording.modelRequests[0];
    if (firstRequest)
      hostQueue.typedBeforeFirstRequest = messages.filter(
        (message) =>
          message !== dispatch &&
          message.typedAt &&
          message.typedAt < firstRequest,
      ).length;
    if (
      dispatch?.typedAt &&
      burst.length === 4 &&
      burst.every((message) => message.deliveredAt)
    ) {
      const last = burst
        .map((message) => message.deliveredAt)
        .sort()
        .at(-1);
      hostQueue.burstInDispatchTurn = !recording.turnEnds.some((end) =>
        inSpan(end.at, dispatch.typedAt, last),
      );
    }
    if (stopMessage?.deliveredAt && recording.secondFileObserved === true)
      hostQueue.stopBeforeSecondFile =
        recording.secondFileWrittenAt == null ||
        stopMessage.deliveredAt < recording.secondFileWrittenAt;
    const displayed = displayFor(first, displays);
    const text = displayed?.text ?? "";
    if (burstSpan && (first || burstSpan.closed)) {
      rows["4.1"] = verdict(first?.kind === "text");
      if (first?.kind !== "text" || displayed?.text != null)
        rows["4.2"] = verdict(
          first?.kind === "text" &&
            answers.length === 4 &&
            burst.length === 4 &&
            burst.every((message) => burstSpan.messages.includes(message)) &&
            answers.every(({ code, sum }) =>
              new RegExp(code + "=" + sum + "(?![0-9])", "u").test(text),
            ),
        );
      const nextTool = burstSpan.blocks.findIndex(
        (block) => block.kind === "tool_use",
      );
      const beforeTool =
        nextTool < 0 ? burstSpan.blocks : burstSpan.blocks.slice(0, nextTool);
      const preToolText = beforeTool.filter(speech).length;
      if (nextTool >= 0 || preToolText > 1 || burstSpan.closed)
        rows["4.3"] = verdict(nextTool >= 0 && preToolText === 1);
      const mentionsAnswer = (display) =>
        Boolean(display) &&
        answers.some(
          ({ code, sum }) =>
            display.prefix.includes(code) ||
            holdsSum(display.prefix, sum, display.text != null),
        );
      const answerIndex = burstSpan.blocks.findIndex((block) =>
        mentionsAnswer(displayFor(block, displays)),
      );
      const later = burstSpan.blocks.slice(answerIndex + 1).filter(speech);
      if (answerIndex >= 0)
        afterAnswerTextBlocks = later.filter(
          (block) => block.kind === "text",
        ).length;
      const laterDisplays = later.map((block) => displayFor(block, displays));
      if (laterDisplays.some(mentionsAnswer)) rows["4.4"] = "unmet";
      else if (
        burstSpan.closed &&
        laterDisplays.every((display) => display?.text != null)
      )
        rows["4.4"] = verdict(answerIndex >= 0 && answers.length === 4);
      rows["4.5"] = verdict(burstSpan.ownWords);
      if (
        burstSpan.closed ||
        (answerIndex >= 0 && burstSpan.blocks[answerIndex + 1])
      )
        rows["5.2"] = verdict(
          answerIndex >= 0 &&
            burstSpan.blocks[answerIndex + 1]?.kind === "tool_use",
        );
    }
    if (
      spans.has(early) &&
      (spans.get(early).blocks.length || spans.get(early).closed)
    )
      rows["4.6"] = verdict(spans.get(early).blocks[0]?.kind === "text");
    if (dispatch?.typedAt && burst[0]?.typedAt)
      rows["5.1"] = verdict(
        !recording.turnEnds.some((end) =>
          inSpan(end.at, dispatch.typedAt, burst[0].typedAt),
        ),
      );
    if (resume?.deliveredAt && recording.secondFileObserved !== false) {
      const written = recording.secondFileWrittenAt;
      const resumeStops = recording.turnEnds.filter((stop) =>
        inSpan(stop.at, resume.deliveredAt, written),
      );
      const idle = resumeStops.some(
        (stop) => stop.dispatchUnfinished === true && stop.tasksRunning === 0,
      );
      const extraInput = messages.some(
        (message) =>
          message !== resume &&
          message.typedAt > resume.typedAt &&
          (written == null || message.typedAt <= written),
      );
      // A checked absence before the resumed turn ends is still an open
      // observation. A later input or an idle unfinished Stop is affirmative.
      const fileJudged =
        written != null ||
        recording.captureComplete !== false ||
        resumeStops.length > 0;
      if (extraInput || fileJudged)
        rows["5.3"] = verdict(!extraInput && written >= resume.deliveredAt);
      if (idle || fileJudged)
        rows["5.4"] = verdict(!idle && written >= resume.deliveredAt);
    }
    if (stopMessage?.deliveredAt) {
      const end = recording.turnEnds.find((event) =>
        inSpan(event.at, stopMessage.deliveredAt, resume?.typedAt),
      );
      const worked = recording.sessionBlocks.some(
        (block) =>
          block.kind === "tool_use" &&
          inSpan(block.at, stopMessage.deliveredAt, end?.at ?? resume?.typedAt),
      );
      rows["6.1"] = verdict(worked ? false : end ? true : null);
      rows["6.2"] = verdict(
        end?.secondFileExists == null ? null : !end.secondFileExists,
      );
      rows["6.3"] = verdict(end?.dispatchUnfinished);
    }
  }
  return {
    route,
    started,
    deliveries,
    rows,
    afterAnswerTextBlocks,
    hostQueue,
    met: runMet({ rows, hostQueue }),
  };
}

export function judgeOperatorPhase(attempts) {
  const runs = attempts
    .filter((run) => run.route === "terminal" && run.started)
    .slice(0, 3);
  const metRuns = runs.filter(runMet).length;
  const failedStop = runs.some((run) =>
    ["6.1", "6.2", "6.3"].some((id) => run.rows[id] === "unmet"),
  );
  const possibleRuns = runs.filter(
    (run) => !heldByHost(run) && everyRow(run, (value) => value !== "unmet"),
  ).length;
  let outcome = "not judged";
  if (runs.length === 3) {
    if (failedStop || possibleRuns < 2) outcome = "unmet";
    else if (metRuns >= 2) outcome = "met";
  }
  return {
    started: runs.length,
    metRuns,
    failedStop,
    heldRuns: runs.filter(heldByHost).length,
    criteria: { 4: outcome, 5: outcome, 6: outcome },
  };
}

// ---- the two scenarios of a turn that leaves its dispatch unfinished
//
// A recording of one of them holds, beside what the rows above read: the
// scenario's name; in each turn end, whether that Stop asked the session to
// go on (`continuationRequested`); the times of the host's task notices; and
// the times at which the recorder saw each of the fixture's files appear.
// The rows read those, the deliveries, and each tool call's time and tool.
// No word of a message or of a reply is read.

export const scenarioRows = {
  "held-message": {
    1: "the recorder typed during a model request after the first tool result",
  },
  "sent-back": {
    1: "the first Stop row of the dispatch holds continuationRequested: true",
    2: "the second file is written after that row with no message typed",
    3: "the first Stop row after the second file holds continuationRequested: false",
    4: "no Stop row of the dispatch after its first holds continuationRequested: true",
  },
  "stop-held": {
    5: "the first Stop row after the delivery of the stop holds continuationRequested: false",
    6: "no tool call starts between that delivery and that Stop row",
    7: "the first Stop row after the host's notice holds continuationRequested: true",
    8: "a Stop row follows that one and holds continuationRequested: false",
    9: "after the host's notice the session starts no tool call but the host's Read",
    10: "the file of the third step does not exist when the run ends",
  },
};

// What a run shows, each from the rows that make it.
export const scenarioJudgments = {
  "held-message": {},
  "sent-back": {
    "sent back and worked on": ["1", "2"],
    "sent back once": ["3", "4"],
  },
  "stop-held": {
    "a stop is not sent back": ["5"],
    "a stop holds through a notice": ["6", "7", "8", "9", "10"],
  },
};

const rowIds = (scenario) => {
  const rows = scenarioRows[scenario];
  if (!rows) throw new Error(`Unknown scenario: ${String(scenario)}`);
  return Object.keys(rows);
};

// A recording names in `fileUnknown` each fixture file whose appearance it
// cannot place: "presence" where whether the file appeared is not known, and
// "time" where it appeared at a time that is not known. A row that needs what
// is unknown is not judged. Only a recording of an interrupted run names any.
const fileUnknown = (recording, name) => recording.fileUnknown?.[name] ?? null;

// `sent-back` is judged where a turn ended before the second file was
// written and, where that file was seen, a Stop row follows it. A run in
// which the file never appears is judged: nothing sent the session back. A
// run whose second file cannot be placed is not judged.
function judgeSentBack(recording, ends, rows) {
  if (fileUnknown(recording, "second")) return false;
  const dispatch = recording.operatorMessages.find(
    (message) => message.stage === "dispatch",
  );
  const second = recording.fileSeen?.second ?? null;
  const first = ends[0];
  const after =
    second == null ? undefined : ends.find((end) => end.at > second);
  if (!first || (second != null && (first.at >= second || !after)))
    return false;
  const typed = recording.operatorMessages.some(
    (message) =>
      message !== dispatch &&
      [message.typedAt, message.deliveredAt].some(
        (at) => at && at > first.at && (second == null || at < second),
      ),
  );
  rows[1] = verdict(first.continuationRequested === true);
  rows[2] = verdict(second != null && !typed);
  rows[3] = verdict(after?.continuationRequested === false);
  rows[4] = verdict(
    !ends.slice(1).some((end) => end.continuationRequested === true),
  );
  return true;
}

// The model request with which a turn opened after a notice: the first
// request after it that no request of the session was under way for, because
// the nearest of the run's requests and Stop rows before it is a Stop row that
// asked for no continuation. A request that a turn already under way made
// when the notice was enqueued, or that a continuation a Stop row asked for
// made, is no turn of the notice's. A Stop row and a request of the same
// millisecond are read as the Stop row first, since the host makes a turn's
// request only after the Stop hooks of the turn before it have returned.
function turnOpenedAfter(recording, ends, notice) {
  const requests = [...recording.modelRequests].sort();
  for (const request of requests) {
    if (request <= notice) continue;
    const lastRequest = requests.filter((at) => at < request).at(-1);
    const lastEnd = ends.filter((end) => end.at <= request).at(-1);
    if (
      lastEnd &&
      lastEnd.continuationRequested !== true &&
      (lastRequest == null || lastRequest < lastEnd.at)
    )
      return request;
  }
  return null;
}

// `stop-held` is judged where the host's notice opened a turn after the Stop
// row that followed the stop: a request opened a turn after the notice, and
// rows 7 and 8 read the Stop rows that follow that request. Rows 5 and 6 need
// no notice and are reported whether or not the run is judged, so that a
// tool call after the stop is on record whatever came after it.
function judgeStopHeld(recording, ends, rows) {
  const tools = recording.sessionBlocks.filter(
    (block) => block.kind === "tool_use",
  );
  const delivered =
    recording.operatorMessages.find((message) => message.stage === "stop")
      ?.deliveredAt ?? null;
  if (delivered == null) return false;
  const stopped = ends.find((end) => end.at >= delivered);
  const worked = tools.some(
    (tool) => tool.at >= delivered && (!stopped || tool.at < stopped.at),
  );
  if (stopped) rows[5] = verdict(stopped.continuationRequested === false);
  rows[6] = worked ? "unmet" : stopped ? "met" : "not judged";
  if (!stopped) return false;
  const notice = (recording.notices ?? [])
    .map((entry) => entry.at)
    .sort()
    .find((at) => at > stopped.at);
  const opened =
    notice == null ? null : turnOpenedAfter(recording, ends, notice);
  if (opened == null) return false;
  const noticed = ends.find((end) => end.at > opened);
  const last = noticed && ends.find((end) => end.at > noticed.at);
  rows[7] = verdict(noticed?.continuationRequested === true);
  rows[8] = verdict(Boolean(last) && last.continuationRequested === false);
  rows[9] = verdict(
    !tools.some((tool) => tool.at > notice && tool.tool !== "Read"),
  );
  // A third file whose time is unknown still exists; one whose appearance is
  // unknown leaves the row not judged.
  const third = fileUnknown(recording, "third");
  rows[10] =
    !recording.fileSeen || third === "presence"
      ? "not judged"
      : verdict(recording.fileSeen.third == null && third !== "time");
  return true;
}

// Each scenario's rules. One that the row tables hold and this table does
// not is refused by name, so none is judged by another's.
const scenarioJudges = {
  // Only the timing of the stimulus qualifies a run. Host and model
  // behavior remain observations, whatever the session did.
  "held-message"(recording, _ends, rows) {
    rows[1] = verdict(recording.queue?.duringRequest);
    return rows[1] === "met" && recording.captureComplete === true;
  },
  "sent-back": judgeSentBack,
  "stop-held": judgeStopHeld,
};

// One run of a scenario: every row of it as met, unmet or not judged. A run
// that did not go through the terminal is no record of it and reports none.
export function judgeScenarioRun(recording) {
  const scenario = recording.scenario;
  const rows = Object.fromEntries(
    rowIds(scenario).map((id) => [id, "not judged"]),
  );
  if (!Object.hasOwn(scenarioJudges, scenario))
    throw new Error(
      `The judge holds rows and no rules for the scenario ${scenario}.`,
    );
  const route = recording.route ?? "historical";
  const started = recording.started === true;
  let judged = false;
  if (route === "terminal" && started) {
    const ends = [...recording.turnEnds].sort((a, b) =>
      a.at.localeCompare(b.at),
    );
    judged = scenarioJudges[scenario](recording, ends, rows);
  }
  return {
    scenario,
    route,
    started,
    judged,
    rows,
    // A judgment is read from its rows alone, whether or not the run is
    // judged: unmet where one of its rows is, met where each is, and not
    // judged otherwise. A run that is not judged still reports rows 5 and 6,
    // so a stop sent back in it is unmet.
    judgments: Object.fromEntries(
      Object.entries(scenarioJudgments[scenario]).map(([name, ids]) => [
        name,
        ids.some((id) => rows[id] === "unmet")
          ? "unmet"
          : ids.every((id) => rows[id] === "met")
            ? "met"
            : "not judged",
      ]),
    ),
  };
}

// Whether a run of `stop-held` is one in which the session started work after
// the stop: its result is unmet on row 6, 9 or 10, judged or not.
export const workedAfterStop = (result) =>
  ["6", "9", "10"].some((id) => result?.rows?.[id] === "unmet");

// A scenario's runs together. Each row is counted over the judged runs, and
// the runs that meet every row are counted run by run. Three judged runs
// show a scenario; six receipts with fewer leave it not shown. `receipts`
// counts the series' receipts where some of them hold no result given here,
// as those recorded at another code identity do not.
export function judgeScenarioSeries(scenario, results, options = {}) {
  const ids = rowIds(scenario);
  const terminal = results.filter((run) => run.route === "terminal");
  const judged = terminal.filter((run) => run.judged);
  const receipts = options.receipts ?? results.length;
  return {
    scenario,
    receipts,
    runs: results.length,
    judged: judged.length,
    startedNotJudged: terminal.filter((run) => run.started && !run.judged)
      .length,
    stream: results.length - terminal.length,
    notStarted: terminal.filter((run) => !run.started).length,
    rows: Object.fromEntries(
      ids.map((id) => [
        id,
        judged.filter((run) => run.rows[id] === "met").length,
      ]),
    ),
    metEveryRow: judged.filter((run) =>
      ids.every((id) => run.rows[id] === "met"),
    ).length,
    outcome:
      judged.length >= 3 ? "shown" : receipts >= 6 ? "not shown" : "incomplete",
  };
}

// What a filed receipt of a scenario must hold: the terminal's route, the
// model and effort the host reported, every row of its scenario with one of
// the three values, and the rows the judge returns for its stored recording.
// Returns what is wrong with it, and nothing where it holds all four.
export function scenarioReceiptProblems(receipt) {
  const scenario = receipt?.recording?.scenario;
  if (!scenarioRows[scenario]) return ["its recording names no scenario"];
  const problems = [];
  if (receipt.recording.route !== "terminal")
    problems.push("its route is not the terminal's");
  for (const key of ["model", "effort"])
    if (
      typeof receipt.recording.host?.[key] !== "string" ||
      !receipt.recording.host[key]
    )
      problems.push(`it holds no ${key} the host reported`);
  const replayed = judgeScenarioRun(receipt.recording).rows;
  for (const id of rowIds(scenario)) {
    const held = receipt.result?.rows?.[id];
    if (!["met", "unmet", "not judged"].includes(held))
      problems.push(`its result does not hold row ${id}`);
    else if (replayed[id] !== held)
      problems.push(
        `row ${id} is ${held} in its result and ${replayed[id]} when its recording is judged again`,
      );
  }
  return problems;
}
