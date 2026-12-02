export const THEMES = ["midnight", "violet", "lagoon"];
export function themeForCategory(category) {
  if (category === "Ocean") return "lagoon";
  if (category === "Music") return "violet";
  return "midnight";
}
