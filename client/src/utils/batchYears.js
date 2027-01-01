const FIRST_BATCH_YEAR = 2015;
const LAST_BATCH_YEAR = 2035;

// Preselected when registering a new student.
export const DEFAULT_BATCH_YEAR = 2027;

// Newest first. Keeps growing with the calendar once LAST_BATCH_YEAR has passed.
export function getBatchYears() {
  const lastYear = Math.max(LAST_BATCH_YEAR, new Date().getFullYear());
  return Array.from({ length: lastYear - FIRST_BATCH_YEAR + 1 }, (_, index) => lastYear - index);
}
