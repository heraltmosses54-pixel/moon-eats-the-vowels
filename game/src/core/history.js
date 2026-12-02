export function historyLine(entry) {
  return `${entry.word} +${entry.points} (${entry.category})`;
}
export function bestWord(found) {
  return [...found].sort((a, b) => b.points - a.points)[0] || null;
}
