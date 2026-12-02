import { CONFIG, TAGLINE, TITLE } from "../core/config.js";
export function headerBar(state) {
  const lives = "♥".repeat(Math.max(0, state.lives)) + "♡".repeat(Math.max(0, 3 - state.lives));
  return `<header class="panel header">
    <div class="brand"><div class="moon-badge">☾</div>
      <div><h1>${TITLE}</h1><p>${TAGLINE}</p></div></div>
    <div class="stat"><span>SCORE</span><strong>${state.score.toLocaleString()}</strong>
      <small>target ${CONFIG.target.toLocaleString()}</small></div>
    <div class="stat"><span>MOON</span><strong>${state.round + 1} / ${CONFIG.rounds}</strong>
      <small>${state.correct} solved</small></div>
    <div class="stat"><span>STREAK</span><strong>x${state.streak}</strong>
      <small>best x${state.bestStreak}</small></div>
    <div class="stat lives"><span>LIVES</span><strong>${lives}</strong>
      <small>${state.seconds}s left</small></div>
  </header>`;
}
