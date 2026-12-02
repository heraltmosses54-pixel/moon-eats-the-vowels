export function lifeHearts(lives) {
  return "♥".repeat(Math.max(0, lives)) + "♡".repeat(Math.max(0, 3 - lives));
}
