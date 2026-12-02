export function starField(count = 90) {
  let html = "";
  for (let i = 0; i < count; i++) {
    const x = (i * 37.7) % 100, y = (i * 53.3) % 100;
    const s = 1 + (i % 3);
    html += `<i class="star" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i % 7) * 0.4}s"></i>`;
  }
  return html;
}
