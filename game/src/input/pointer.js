export function bindClicks(root, handlers) {
  root.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-tile]");
    if (tile) return handlers.tile(Number(tile.dataset.tile));
    const power = event.target.closest("[data-power]");
    if (power) return handlers.power(power.dataset.power);
    const action = event.target.closest("[data-action]");
    if (action) return handlers.action(action.dataset.action);
  });
}
