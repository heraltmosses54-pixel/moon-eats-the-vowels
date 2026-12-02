export const ACHIEVEMENTS = [
  { id: "first", name: "First Light", test: (s) => s.correct >= 1 },
  { id: "streak3", name: "Triple Crescent", test: (s) => s.bestStreak >= 3 },
  { id: "streak6", name: "Six-Moon Streak", test: (s) => s.bestStreak >= 6 },
  { id: "rich", name: "Halfway to Full", test: (s) => s.score >= 3000 },
  { id: "target", name: "Full Moon", test: (s) => s.score >= 6000 },
  { id: "clean", name: "Unbitten", test: (s) => s.correct >= 5 && s.wrong === 0 },
];
export function earnedAchievements(state) {
  return ACHIEVEMENTS.filter((a) => a.test(state));
}
