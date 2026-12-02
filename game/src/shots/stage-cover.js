import { currentClue } from "../core/state.js";
export function stageCover(state) {
  state.round = 8; state.score = 4850; state.streak = 6;
  state.bestStreak = 6; state.correct = 8; state.lives = 2;
  state.seconds = 34; state.eclipseIn = 3;
  state.run[8] = { answer: "ECLIPSE", category: "Night Sky",
    clue: "When one shadow swallows another light." };
  const clue = currentClue(state);
  state.tiles = [..."ECLIPSE"].map((letter, i) => ({
    id: 900 + i, letter, needed: true, gold: letter === "S",
    placed: i < 3, eaten: false, hinted: i === 3,
  })).concat([
    { id: 920, letter: "A", needed: false, gold: true, placed: false, eaten: true, hinted: false },
    { id: 921, letter: "O", needed: false, gold: false, placed: false, eaten: true, hinted: false },
    { id: 922, letter: "R", needed: false, gold: false, placed: false, eaten: false, hinted: false },
  ]);
  state.placed = [900, 901, 902];
  state.eatenLog = ["A", "O"];
  state.found = [
    { word: "MOON", points: 620, category: "Night Sky" },
    { word: "CORAL", points: 715, category: "Ocean" },
    { word: "MELODY", points: 840, category: "Music" },
    { word: "NOODLE", points: 905, category: "Warung" },
    { word: "LANTERN", points: 1010, category: "Travel" },
  ];
  state.feedback = "ECL… next bite in 3s. Gold S pays +50.";
  state.feedbackKind = "warn";
  state.paused = true;
  return state;
}
