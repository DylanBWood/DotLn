import { correctedField, isFailedJudgment } from "./control.mjs";
export const recutCommands = (
  order,
  host = process.env.CODEX_THREAD_ID ? "codex" : "claude",
) => {
  const worker = `npm run worker -- review --kind criteria --host ${host} --order ${order}`;
  return {
    planner: `${worker} --recut`,
    refuter: `${worker} --recheck <planner-report>`,
    amend: `npm run plan -- amend-order ${order} --recut <refuter-report>`,
  };
};

export function recutEpisode(control, order, recordedAt) {
  // Old shared logs number records in their segment, as does the waiver fold.
  const segment = control.eventSegments.get(control.locations.get(order)) ?? [];
  const at = segment.findLastIndex(
    (event) =>
      event.workOrderId === order &&
      event.type === "WorkOrderActivated" &&
      (!recordedAt || event.recordedAt === recordedAt),
  );
  if (at < 0) return null;
  const next = segment.findIndex(
    (event, index) =>
      index > at &&
      event.workOrderId === order &&
      event.type === "WorkOrderActivated",
  );
  const events = next < 0 ? segment : segment.slice(0, next);
  const corrections = events
    .slice(at)
    .filter(
      (event) =>
        event.workOrderId === order && event.type === "RecordCorrected",
    );
  const failures = events
    .slice(at + 1)
    .flatMap((event, i) =>
      event.workOrderId === order && isFailedJudgment(event)
        ? [
            {
              event,
              ordinal: at + i + 2,
              reportPath: correctedField(
                corrections,
                event,
                at + i + 2,
                "reportPath",
              ),
              checkpointSha: correctedField(
                corrections,
                event,
                at + i + 2,
                "checkpointSha",
              ),
            },
          ]
        : [],
    )
    .slice(0, 2);
  return failures.length === 2
    ? {
        activation: events[at],
        checkpointHistory: events
          .slice(at)
          .filter((event) => event.workOrderId === order)
          .flatMap((event) =>
            [
              event.checkpointSha,
              event.type === "RecordCorrected" && event.fields.checkpointSha,
            ].filter(Boolean),
          ),
        checkpoints: events.slice(at).flatMap((event, i) => {
          if (event.workOrderId !== order) return [];
          const sha = correctedField(
            corrections,
            event,
            at + i + 1,
            "checkpointSha",
          );
          return sha ? [sha] : [];
        }),
        checkpointSha: correctedField(
          corrections,
          events[at],
          at + 1,
          "checkpointSha",
        ),
        failures,
      }
    : null;
}
