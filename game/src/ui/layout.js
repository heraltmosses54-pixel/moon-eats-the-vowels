import { achievementStrip } from "./achievement-strip.js";
import { categoryStrip } from "./category-strip.js";
import { cluePanel } from "./clue-panel.js";
import { eclipsePanel } from "./eclipse-panel.js";
import { footerBar } from "./footer-bar.js";
import { foundPanel } from "./found-panel.js";
import { headerBar } from "./header-bar.js";
import { howtoPanel } from "./howto-panel.js";
import { powersPanel } from "./powers-panel.js";
import { resultsPanel } from "./results-panel.js";
import { tileBank } from "./tile-bank.js";
export function layout(state, view) {
  if (view === "results" || state.over) {
    return `${headerBar(state)}<main class="results-wrap">${resultsPanel(state)}
      ${foundPanel(state)}</main>${footerBar(state)}`;
  }
  if (view === "howto") {
    return `${headerBar(state)}<main class="howto-wrap">${howtoPanel()}
      <div>${cluePanel(state)}${tileBank(state)}</div></main>${footerBar(state)}`;
  }
  return `${headerBar(state)}${categoryStrip(state)}${achievementStrip(state)}
    <main class="board">
      <div class="col-left">${cluePanel(state)}${powersPanel(state)}</div>
      <div class="col-right">${eclipsePanel(state)}${tileBank(state)}${foundPanel(state)}</div>
    </main>${footerBar(state)}`;
}
