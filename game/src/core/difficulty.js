export function difficultyForRound(round) {
  if (round < 4) return { name: "New Moon", eclipseEvery: 8 };
  if (round < 8) return { name: "Crescent", eclipseEvery: 7 };
  return { name: "Full Eclipse", eclipseEvery: 6 };
}
export function difficultyLabel(round) {
  return difficultyForRound(round).name;
}
