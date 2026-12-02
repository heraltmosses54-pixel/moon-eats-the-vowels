export const CATEGORY_META = {
  "Night Sky": { icon: "☾", colour: "#9fe8ff" },
  Ocean: { icon: "≈", colour: "#7ce7d4" },
  Garden: { icon: "❀", colour: "#8ff0b3" },
  Music: { icon: "♪", colour: "#ffb3c1" },
  Warung: { icon: "☕", colour: "#ffd94d" },
  Travel: { icon: "➤", colour: "#c9b8ff" },
};
export function categoryIcon(name) { return CATEGORY_META[name]?.icon || "✦"; }
