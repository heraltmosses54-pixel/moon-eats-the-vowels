export const SHORTCUTS = [
  ["Type", "place a matching tile"],
  ["⌫", "take back the last tile"],
  ["Esc", "clear placed tiles"],
];
export function shortcutText() {
  return SHORTCUTS.map(([key, help]) => `${key}: ${help}`).join(" · ");
}
