import { esc } from "./escape.js";
export function foundPanel(state) {
  const rows = state.found.slice(-7).reverse().map((row) =>
    `<div class="found-row"><strong>${esc(row.word)}</strong>
     <span>${esc(row.category)}</span><b>+${row.points}</b></div>`).join("");
  return `<section class="panel found-panel"><h3>Solved words</h3>
    ${rows || "<p class='muted'>Your solved words will stack here.</p>"}
    <div class="found-total"><span>Run total</span><strong>${state.score.toLocaleString()}</strong></div>
  </section>`;
}
