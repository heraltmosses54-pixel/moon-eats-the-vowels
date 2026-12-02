import { categoryIcon } from "../data/category-meta.js";
export function categoryCard(name, active) {
  return `<span class="${active ? "active" : ""}">${categoryIcon(name)} ${name}</span>`;
}
