export function stageResults(state) {
  state.over = true; state.won = true; state.score = 7240;
  state.correct = 11; state.wrong = 2; state.hintsUsed = 1;
  state.bestStreak = 7; state.streak = 4; state.lives = 1;
  state.round = 11;
  state.found = [
    ["MOON", 620], ["CORAL", 715], ["MELODY", 840], ["NOODLE", 905],
    ["LANTERN", 1010], ["AURORA", 880], ["GARDEN", 760], ["TICKET", 690],
  ].map(([word, points]) => ({ word, points, category: "Run" }));
  state.paused = true;
  return state;
}
