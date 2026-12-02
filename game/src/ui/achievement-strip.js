import { earnedAchievements } from "../core/achievements.js";
export function achievementStrip(state) {
  const earned = earnedAchievements(state);
  return `<section class="panel achievement-strip">
    <span>Achievements</span>
    ${earned.length ? earned.map((a) => `<b>✦ ${a.name}</b>`).join("")
      : "<em>solve a word to light the first one</em>"}
  </section>`;
}
