export function stagePlay(state) {
  state.round = 2; state.score = 1240; state.streak = 2;
  state.bestStreak = 2; state.correct = 2; state.seconds = 47;
  state.eclipseIn = 5;
  state.run[2] = { answer: "CORAL", category: "Ocean",
    clue: "Tiny animals building a colourful reef city." };
  state.tiles = [..."CORAL"].map((letter, i) => ({
    id: 700 + i, letter, needed: true, gold: letter === "A",
    placed: i < 2, eaten: false, hinted: false,
  })).concat([..."EIOUT"].map((letter, i) => ({
    id: 720 + i, letter, needed: false, gold: false,
    placed: false, eaten: letter === "E", hinted: false,
  })));
  state.placed = [700, 701];
  state.eatenLog = ["E"];
  state.found = [
    { word: "MOON", points: 620, category: "Night Sky" },
    { word: "SEED", points: 620, category: "Garden" },
  ];
  state.feedback = "CO… the moon ate E. Keep spelling.";
  state.feedbackKind = "info";
  state.paused = true;
  return state;
}
