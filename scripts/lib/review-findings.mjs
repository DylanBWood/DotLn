// A final review's findings are counted by class from its PhaseResult record
// and recorded with the immutable result; planning consumes the event and
// never a report.
const findingClasses = ["escape", "integration", "new-scope", "unclassed"];

/** The counts a final review's event recorded, one for each class, or null
 * where the event holds no complete count. */
export const measuredFindingCounts = (event) =>
  findingClasses.every(
    (name) =>
      Number.isSafeInteger(event.findingCounts?.[name]) &&
      event.findingCounts[name] >= 0,
  )
    ? event.findingCounts
    : null;
