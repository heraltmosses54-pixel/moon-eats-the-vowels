export const TUTORIAL_STEPS = [
  "Read the clue",
  "Click tiles to spell",
  "Beat the next bite",
  "Spend points to recover",
];
export function tutorialStep(index) {
  return TUTORIAL_STEPS[Math.min(index, TUTORIAL_STEPS.length - 1)];
}
