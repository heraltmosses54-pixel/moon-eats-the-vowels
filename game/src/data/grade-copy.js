export const GRADE_COPY = {
  "Full Moon": "You outspelled the shadow.",
  "Bright Crescent": "The target is yours.",
  "Half Moon": "Close — one cleaner streak wins it.",
  "Thin Crescent": "The vowels will return tomorrow.",
};
export function gradeCopy(grade) { return GRADE_COPY[grade] || ""; }
