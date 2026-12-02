export function summariseHistory(found) {
  return {
    solved: found.length,
    points: found.reduce((sum, f) => sum + f.points, 0),
    longest: found.reduce((a, f) => f.word.length > a.length ? f.word : a, ""),
  };
}
