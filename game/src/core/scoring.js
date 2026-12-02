import { CONFIG } from "./config.js";
import { wordValue } from "./letters.js";
export function scoreWord(word, secondsLeft, goldUsed, streak) {
  const base = word.length * 100;
  const letters = wordValue(word);
  const time = Math.max(0, Math.round(secondsLeft)) * 5;
  const gold = goldUsed * CONFIG.goldBonus;
  const chain = streak * 25;
  return { base, letters, time, gold, chain,
    total: base + letters + time + gold + chain };
}
export function gradeFor(score, target) {
  if (score >= target * 1.35) return "Full Moon";
  if (score >= target) return "Bright Crescent";
  if (score >= target * 0.7) return "Half Moon";
  return "Thin Crescent";
}
