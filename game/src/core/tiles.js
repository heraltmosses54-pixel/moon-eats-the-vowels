import { CONFIG } from "./config.js";
import { DECOY_POOL, isVowel } from "./letters.js";
import { seededRandom, shuffle } from "./random.js";
let nextId = 1;
export function makeTiles(answer, seed) {
  const rand = seededRandom(seed);
  const tiles = [...answer].map((letter) => ({
    id: nextId++, letter, needed: true, gold: false,
    placed: false, eaten: false, hinted: false,
  }));
  while (tiles.length < CONFIG.tileCount) {
    const letter = DECOY_POOL[Math.floor(rand() * DECOY_POOL.length)];
    tiles.push({ id: nextId++, letter, needed: false, gold: false,
      placed: false, eaten: false, hinted: false });
  }
  const mixed = shuffle(tiles, rand);
  const goldNeeded = mixed.find((t) => t.needed);
  if (goldNeeded) goldNeeded.gold = true;
  const goldDecoy = mixed.find((t) => !t.needed && isVowel(t.letter));
  if (goldDecoy) goldDecoy.gold = true;
  return mixed;
}
export function availableTiles(tiles) {
  return tiles.filter((t) => !t.placed && !t.eaten);
}
