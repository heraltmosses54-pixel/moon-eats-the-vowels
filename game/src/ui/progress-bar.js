import { CONFIG } from "../core/config.js";
export function progressBar(state) {
  const pct = Math.min(100, Math.round((state.score / CONFIG.target) * 100));
  return `<div class="target-meter"><i style="width:${pct}%"></i>
    <span>${pct}% of target</span></div>`;
}
