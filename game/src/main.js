import { clearPlaced, placeTile, skipRound, tickSecond,
  unplaceLast, usePower } from "./core/actions.js";
import { freshState } from "./core/state.js";
import { cueBad, cueEat, cueGood, cuePlace, cuePower, cueWin }
  from "./audio/cues.js";
import { starField } from "./fx/stars.js";
import { bindClicks } from "./input/pointer.js";
import { bindKeyboard } from "./input/keyboard.js";
import { stageShot } from "./shots/stage.js";
import { layout } from "./ui/layout.js";

// Entry point: stage screenshot states, bind input, tick the eclipse clock.
const params = new URLSearchParams(location.search);
const seed = Number(params.get("seed") || 7);
let state = freshState(seed);
let view = "play";
const staged = stageShot(state, params.get("shot"));
state = staged.state; view = staged.view;

const app = document.getElementById("app");
const stars = document.getElementById("stars");
stars.innerHTML = starField(110);

function render() { app.innerHTML = layout(state, view); }
function after(kind) {
  if (state.feedbackKind === "good") cueGood();
  else if (state.feedbackKind === "bad") cueBad();
  else if (kind === "place") cuePlace();
  if (state.over && state.won) cueWin();
  render();
}
bindClicks(app, {
  tile(id) { placeTile(state, id); after("place"); },
  power(id) { usePower(state, id); cuePower(); render(); },
  action(name) {
    if (name === "back") unplaceLast(state);
    if (name === "clear") clearPlaced(state);
    if (name === "skip") skipRound(state);
    if (name === "restart") { state = freshState(seed + Date.now() % 997); view = "play"; }
    if (name === "howto") view = view === "howto" ? "play" : "howto";
    after(name);
  },
});
bindKeyboard({
  back() { unplaceLast(state); render(); },
  clear() { clearPlaced(state); render(); },
  letter(ch) {
    const tile = state.tiles.find((t) =>
      !t.placed && !t.eaten && t.letter === ch);
    if (tile) { placeTile(state, tile.id); after("place"); }
  },
  enter() { render(); },
});
render();
// One tick per second: timer, eclipse bite, re-render.
setInterval(() => {
  if (state.paused || state.over) return;
  const before = state.eatenLog.length;
  tickSecond(state);
  if (state.eatenLog.length > before) cueEat();
  render();
}, 1000);
