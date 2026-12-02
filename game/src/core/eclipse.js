import { isVowel } from "./letters.js";
export function eclipseTarget(tiles) {
  const free = tiles.filter((t) => !t.placed && !t.eaten);
  return free.find((t) => !t.needed && isVowel(t.letter))
    || free.find((t) => !t.needed)
    || free.find((t) => isVowel(t.letter))
    || free[0] || null;
}
export function eatTile(tiles) {
  const target = eclipseTarget(tiles);
  if (target) target.eaten = true;
  return target;
}
export function eatenLetters(tiles) {
  return tiles.filter((t) => t.eaten).map((t) => t.letter);
}
export function neededEaten(tiles) {
  return tiles.some((t) => t.eaten && t.needed);
}
