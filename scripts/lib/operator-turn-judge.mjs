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
