export function bindTouch(root, handlers) {
  root.addEventListener("touchstart", (event) => {
    const tile = event.target.closest("[data-tile]");
    if (tile) handlers.tile(Number(tile.dataset.tile));
  }, { passive: true });
}
