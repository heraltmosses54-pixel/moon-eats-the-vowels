import { POWERS } from "../core/powers.js";
export function powersPanel(state) {
  const buttons = POWERS.map((power) => {
    const left = state.powers[power.id];
    const label = power.id === "shuffle" ? "∞" : left;
    return `<button class="power" data-power="${power.id}" ${left <= 0 ? "disabled" : ""}>
      <strong>${power.icon} ${power.name} · ${label}</strong>
      <span>${power.help}${power.cost ? ` · ${power.cost} pts` : ""}</span>
    </button>`;
  }).join("");
  return `<section class="panel powers-panel"><h3>Powers</h3>
    <div class="powers">${buttons}</div></section>`;
}
