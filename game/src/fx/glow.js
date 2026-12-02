export function glow(el) {
  if (!el) return;
  el.classList.add("glow");
  setTimeout(() => el.classList.remove("glow"), 900);
}
