import { formatSeconds, timeDanger } from "../core/timer.js";
export function timerBadge(state) {
  return `<span class="timer-badge ${timeDanger(state.seconds) ? "danger" : ""}">
    ${formatSeconds(state.seconds)}</span>`;
}
