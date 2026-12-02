import { CONFIG } from "../core/config.js";
import { gradeFor } from "../core/scoring.js";
export function resultsPanel(state) {
  const grade = gradeFor(state.score, CONFIG.target);
  return `<section class="panel results-panel">
    <div class="eyebrow">${state.won ? "The moon is full" : "The eclipse wins this time"}</div>
    <h2>${grade}</h2>
    <div class="result-score">${state.score.toLocaleString()}</div>
    <p>Target ${CONFIG.target.toLocaleString()} · ${state.correct} solved ·
       best streak x${state.bestStreak} · ${state.wrong} wrong ·
       ${state.hintsUsed} hints · lives ${Math.max(0, state.lives)}</p>
    <div class="result-words">${state.found.map((f) =>
      `<span>${f.word} <b>+${f.points}</b></span>`).join("")}</div>
    <button class="primary" data-action="restart">Play another 12 moons</button>
  </section>`;
}
