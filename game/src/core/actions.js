import { CONFIG } from "./config.js";
import { eatTile, neededEaten } from "./eclipse.js";
import { scoreWord } from "./scoring.js";
import { currentClue, placedWord } from "./state.js";
import { makeTiles } from "./tiles.js";
import { seededRandom, shuffle } from "./random.js";

export function placeTile(state, id) {
  const tile = state.tiles.find((t) => t.id === id);
  const clue = currentClue(state);
  if (!tile || tile.placed || tile.eaten || state.over) return state;
  if (state.placed.length >= clue.answer.length) return state;
  tile.placed = true;
  state.placed.push(id);
  if (state.placed.length === clue.answer.length) submitWord(state);
  return state;
}
export function unplaceLast(state) {
  const id = state.placed.pop();
  const tile = state.tiles.find((t) => t.id === id);
  if (tile) tile.placed = false;
  return state;
}
export function clearPlaced(state) {
  for (const id of state.placed) {
    const tile = state.tiles.find((t) => t.id === id);
    if (tile) tile.placed = false;
  }
  state.placed = [];
  return state;
}
export function submitWord(state) {
  const clue = currentClue(state);
  const word = placedWord(state);
  if (word === clue.answer) {
    const goldUsed = state.placed
      .map((id) => state.tiles.find((t) => t.id === id))
      .filter((t) => t && t.gold).length;
    const scored = scoreWord(word, state.seconds, goldUsed, state.streak);
    state.score += scored.total;
    state.lastScore = scored;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correct += 1;
    state.found.push({ word, points: scored.total, category: clue.category });
    state.feedback = `${word} +${scored.total}  ·  streak x${state.streak}`;
    state.feedbackKind = "good";
    advanceRound(state);
  } else {
    state.wrong += 1;
    state.streak = 0;
    state.seconds = Math.max(1, state.seconds - CONFIG.wrongPenalty);
    state.feedback = `${word} is not it. -${CONFIG.wrongPenalty}s, streak lost.`;
    state.feedbackKind = "bad";
    clearPlaced(state);
  }
  return state;
}
export function advanceRound(state) {
  if (state.round + 1 >= state.run.length) return finishRun(state);
  state.round += 1;
  state.seconds = CONFIG.roundSeconds;
  state.eclipseIn = CONFIG.eclipseEvery;
  state.frozen = 0;
  state.placed = [];
  state.tiles = makeTiles(currentClue(state).answer, state.seed * 31 + state.round + 1);
  return state;
}
export function failRound(state, reason) {
  const clue = currentClue(state);
  state.lives -= 1;
  state.streak = 0;
  state.feedback = `${reason} It was ${clue.answer}. Lives left ${Math.max(0, state.lives)}.`;
  state.feedbackKind = "bad";
  if (state.lives <= 0) return finishRun(state);
  return advanceRound(state);
}
export function finishRun(state) {
  state.over = true;
  state.won = state.score >= CONFIG.target && state.lives > 0;
  return state;
}
export function tickSecond(state) {
  if (state.over || state.paused) return state;
  state.seconds -= 1;
  if (state.frozen > 0) state.frozen -= 1;
  else {
    state.eclipseIn -= 1;
    if (state.eclipseIn <= 0) {
      const eaten = eatTile(state.tiles);
      state.eclipseIn = CONFIG.eclipseEvery;
      if (eaten) {
        state.eatenLog.push(eaten.letter);
        state.feedback = neededEaten(state.tiles)
          ? `The moon ate ${eaten.letter} — a letter you need. Moonbeam can restore it.`
          : `The moon ate the ${eaten.letter} tile.`;
        state.feedbackKind = "warn";
      }
    }
  }
  if (state.seconds <= 0) failRound(state, "Time ran out.");
  return state;
}
export function usePower(state, id) {
  if (state.over || state.powers[id] <= 0) return state;
  if (id === "moonbeam") {
    const eaten = state.tiles.find((t) => t.eaten && t.needed)
      || state.tiles.find((t) => t.eaten);
    if (!eaten || state.score < CONFIG.moonbeamCost) {
      state.feedback = eaten ? `Moonbeam costs ${CONFIG.moonbeamCost} points.` : "Nothing eaten yet.";
      state.feedbackKind = "warn"; return state;
    }
    eaten.eaten = false;
    state.score -= CONFIG.moonbeamCost;
    state.powers.moonbeam -= 1;
    state.feedback = `Moonbeam restored ${eaten.letter}. -${CONFIG.moonbeamCost}`;
    state.feedbackKind = "good";
  }
  if (id === "hint") {
    const clue = currentClue(state);
    const next = clue.answer[state.placed.length];
    const tile = state.tiles.find((t) => !t.placed && !t.eaten && t.letter === next);
    if (!tile || state.score < CONFIG.hintCost) {
      state.feedback = tile ? `Hint costs ${CONFIG.hintCost} points.` : "That letter was eaten.";
      state.feedbackKind = "warn"; return state;
    }
    tile.hinted = true;
    state.score -= CONFIG.hintCost;
    state.powers.hint -= 1;
    state.hintsUsed += 1;
    state.feedback = `Next letter is ${next}. -${CONFIG.hintCost}`;
    state.feedbackKind = "info";
  }
  if (id === "freeze") {
    state.frozen = 10;
    state.powers.freeze -= 1;
    state.feedback = "Eclipse frozen for 10 seconds.";
    state.feedbackKind = "good";
  }
  if (id === "shuffle") {
    const rand = seededRandom(Date.now() % 100000);
    state.tiles = shuffle(state.tiles, rand);
    state.feedback = "Tiles shuffled. Fresh eyes, same moon.";
    state.feedbackKind = "info";
  }
  return state;
}
export function skipRound(state) { return failRound(state, "Skipped."); }
