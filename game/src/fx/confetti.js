export function confetti(container, count = 24) {
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = `${(i * 41) % 100}%`;
    bit.style.animationDelay = `${(i % 8) * 0.08}s`;
    container.appendChild(bit);
    setTimeout(() => bit.remove(), 2200);
  }
}
