import { NIGHT_CLUES } from "./clues-night.js";
import { OCEAN_CLUES } from "./clues-ocean.js";
import { GARDEN_CLUES } from "./clues-garden.js";
import { MUSIC_CLUES } from "./clues-music.js";
import { WARUNG_CLUES } from "./clues-warung.js";
import { TRAVEL_CLUES } from "./clues-travel.js";
export const CATEGORIES = ["Night Sky", "Ocean", "Garden", "Music", "Warung", "Travel"];
export const ALL_CLUES = [
  ...NIGHT_CLUES, ...OCEAN_CLUES, ...GARDEN_CLUES,
  ...MUSIC_CLUES, ...WARUNG_CLUES, ...TRAVEL_CLUES,
].map(([answer, category, clue]) => ({ answer, category, clue }));
export const CLUE_COUNT = ALL_CLUES.length;
