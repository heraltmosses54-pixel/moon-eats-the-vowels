export const POWERS = [
  { id: "moonbeam", name: "Moonbeam", icon: "☾", cost: 150,
    help: "Restore one eaten letter" },
  { id: "hint", name: "Hint", icon: "✦", cost: 75,
    help: "Reveal the next letter" },
  { id: "freeze", name: "Freeze", icon: "❄", cost: 0,
    help: "Stop the eclipse for 10s" },
  { id: "shuffle", name: "Shuffle", icon: "⇄", cost: 0,
    help: "Rearrange the tile bank" },
];
export function freshPowers() {
  return { moonbeam: 2, hint: 3, freeze: 2, shuffle: 99 };
}
