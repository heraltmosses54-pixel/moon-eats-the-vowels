export function moonPhase(round, total) {
  const names = ["New", "Crescent", "Half", "Gibbous", "Full"];
  return names[Math.min(names.length - 1, Math.floor((round / total) * names.length))];
}
export function moonGlyph(round, total) {
  return ["●", "☾", "◐", "◑", "○"][Math.min(4, Math.floor((round / total) * 5))];
}
