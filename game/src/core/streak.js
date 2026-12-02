export function streakBonus(streak) { return streak * 25; }
export function streakLabel(streak) {
  if (streak >= 6) return "blazing";
  if (streak >= 3) return "warming";
  if (streak >= 1) return "lit";
  return "dark";
}
