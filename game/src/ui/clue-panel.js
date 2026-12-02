import { currentClue, placedWord } from "../core/state.js";
import { esc } from "./escape.js";
export function cluePanel(state) {
  const clue = currentClue(state);
  const word = placedWord(state);
  const slots = [...clue.answer].map((_, i) =>
    `<div class="slot ${word[i] ? "filled" : ""}">${word[i] || ""}</div>`).join("");
  return `<section class="panel clue-panel">
    <div class="eyebrow">${esc(clue.category)} · ${clue.answer.length} letters</div>
    <h2>${esc(clue.clue)}</h2>
    <div class="slots">${slots}</div>
    <div class="feedback ${state.feedbackKind}">${esc(state.feedback)}</div>
    <div class="clue-actions">
      <button data-action="back">⌫ Back</button>
      <button data-action="clear">Clear</button>
      <button data-action="skip">Skip · lose a life</button>
    </div>
  </section>`;
}
