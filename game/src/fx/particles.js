export function burst(container, label) {
  if (!container) return;
  const el = document.createElement("div");
  el.className = "burst";
  el.textContent = label;
  container.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}
export function shake(el) {
  if (!el) return;
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
}
