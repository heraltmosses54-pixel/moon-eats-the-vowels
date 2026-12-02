import { stageCover } from "./stage-cover.js";
import { stagePlay } from "./stage-play.js";
import { stageResults } from "./stage-results.js";
export function stageShot(state, shot) {
  if (shot === "cover") return { state: stageCover(state), view: "play" };
  if (shot === "play") return { state: stagePlay(state), view: "play" };
  if (shot === "howto") return { state: stagePlay(state), view: "howto" };
  if (shot === "results") return { state: stageResults(state), view: "results" };
  return { state, view: "play" };
}
