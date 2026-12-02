import { CATEGORIES } from "../data/clue-bank.js";
import { currentClue } from "../core/state.js";
export function categoryStrip(state) {
  const active = currentClue(state).category;
  return `<nav class="panel category-strip">${CATEGORIES.map((name) =>
    `<span class="${name === active ? "active" : ""}">${name}</span>`).join("")}
    <b>60 clues</b></nav>`;
}
