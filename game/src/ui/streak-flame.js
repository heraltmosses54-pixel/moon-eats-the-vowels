import { streakLabel } from "../core/streak.js";
export function streakFlame(state) {
  return `<span class="streak-flame">${streakLabel(state.streak)} streak x${state.streak}</span>`;
}
