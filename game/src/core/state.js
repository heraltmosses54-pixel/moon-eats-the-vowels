import { CONFIG } from "./config.js";
import { freshPowers } from "./powers.js";
import { buildRun } from "./rounds.js";
import { makeTiles } from "./tiles.js";
export function freshState(seed = 7) {
  const run = buildRun(seed);
  return {
    seed, run, round: 0, score: 0, lives: CONFIG.lives,
    streak: 0, bestStreak: 0, seconds: CONFIG.roundSeconds,
    eclipseIn: CONFIG.eclipseEvery, frozen: 0,
    tiles: makeTiles(run[0].answer, seed * 31 + 1),
    placed: [], found: [], eatenLog: [], powers: freshPowers(),
    feedback: "Read the clue. Click tiles to spell it.",
    feedbackKind: "info", over: false, won: false, paused: false,
    lastScore: null, correct: 0, wrong: 0, hintsUsed: 0,
  };
}
export function currentClue(state) { return state.run[state.round]; }
export function placedWord(state) {
  return state.placed.map((id) => state.tiles.find((t) => t.id === id)?.letter || "").join("");
}
