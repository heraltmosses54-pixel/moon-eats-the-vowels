export function tileBank(state) {
  const tiles = state.tiles.map((tile) => {
    const cls = ["tile", tile.gold ? "gold" : "", tile.placed ? "placed" : "",
      tile.eaten ? "eaten" : "", tile.hinted ? "hinted" : ""].join(" ");
    const label = tile.eaten ? "☾" : tile.letter;
    return `<button class="${cls}" data-tile="${tile.id}"
      ${tile.placed || tile.eaten ? "disabled" : ""}>
      <span>${label}</span>${tile.gold && !tile.eaten ? "<small>★ +50</small>" : "<small>&nbsp;</small>"}
    </button>`;
  }).join("");
  return `<section class="panel bank-panel">
    <div class="bank-head"><h3>Letter bank</h3>
      <span>Click tiles or type · gold tile pays +50</span></div>
    <div class="tiles">${tiles}</div>
  </section>`;
}
