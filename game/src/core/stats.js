export function accuracy(state) {
  const tries = state.correct + state.wrong;
  return tries ? Math.round((state.correct / tries) * 100) : 100;
}
export function averagePoints(state) {
  return state.correct ? Math.round(state.score / state.correct) : 0;
}
export function lettersEaten(state) { return state.eatenLog.length; }
