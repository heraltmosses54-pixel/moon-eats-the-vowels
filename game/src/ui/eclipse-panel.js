import { CONFIG } from "../core/config.js";
import { eatenLetters, neededEaten } from "../core/eclipse.js";
export function eclipsePanel(state) {
  const pct = state.frozen > 0 ? 100
    : Math.round((state.eclipseIn / CONFIG.eclipseEvery) * 100);
  const eaten = eatenLetters(state.tiles);
  const danger = neededEaten(state.tiles);
  return `<section class="panel eclipse-panel ${danger ? "danger" : ""}">
    <div class="eclipse-moon"><div class="moon-disc"></div><div class="shadow-disc"
      style="transform:translateX(${(100 - pct) * 0.55}%)"></div></div>
    <div class="eclipse-copy">
      <h3>${state.frozen > 0 ? `Eclipse frozen · ${state.frozen}s`
        : `Next bite in ${state.eclipseIn}s`}</h3>
      <div class="meter"><i style="width:${pct}%"></i></div>
      <p>${danger ? "A needed letter is eaten. Moonbeam restores it for 150."
        : "Every 7s the moon eats an unplaced tile, vowels first."}</p>
      <div class="eaten-tray">Eaten: ${eaten.length ? eaten.join(" · ") : "none yet"}</div>
    </div>
  </section>`;
}
