export function footerBar(state) {
  return `<footer class="panel footer">
    <span>60 clues · 6 categories · 12 moons · 10 tiles · 4 powers</span>
    <span>“${state.score.toLocaleString()} / 6,000”</span>
    <button data-action="restart">New run</button>
    <button data-action="howto">How to play</button>
  </footer>`;
}
