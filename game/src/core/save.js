const KEY = "moon-eats-the-vowels-best";
export function loadBest() {
  try { return Number(localStorage.getItem(KEY) || 0); } catch { return 0; }
}
export function saveBest(score) {
  const best = Math.max(loadBest(), score);
  try { localStorage.setItem(KEY, String(best)); } catch { /* offline play still works */ }
  return best;
}
