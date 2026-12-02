export function scoreBreakdown(scored) {
  if (!scored) return "";
  return `<div class="score-breakdown">base ${scored.base} + letters ${scored.letters}
    + time ${scored.time} + gold ${scored.gold} + streak ${scored.chain}</div>`;
}
