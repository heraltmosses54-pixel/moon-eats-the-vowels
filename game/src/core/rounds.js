import { ALL_CLUES } from "../data/clue-bank.js";
import { seededRandom, shuffle } from "./random.js";
export function buildRun(seed = 7) {
  const rand = seededRandom(seed);
  const byLength = shuffle(ALL_CLUES, rand);
  const chosen = [];
  const used = new Set();
  for (const clue of byLength) {
    if (chosen.length >= 12) break;
    if (used.has(clue.category) && chosen.length < 6) continue;
    chosen.push(clue); used.add(clue.category);
  }
  return chosen.sort((a, b) => a.answer.length - b.answer.length);
}
export function roundLabel(index, total) { return `Moon ${index + 1} / ${total}`; }
