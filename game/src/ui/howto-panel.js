export function howtoPanel() {
  return `<section class="panel howto-panel">
    <h3>How to play</h3>
    <ol>
      <li><b>Read the clue.</b> Spell its answer from the 10 tiles.</li>
      <li><b>The moon bites every 7s.</b> It eats an unplaced tile, vowels first.</li>
      <li><b>Gold tiles pay +50.</b> Streaks add +25 each.</li>
      <li><b>Wrong word:</b> -5s and streak lost. Skip or timeout: lose a life.</li>
      <li><b>Win:</b> 6,000 points across 12 moons with a life left.</li>
    </ol>
    <p class="controls">Mouse click tiles · type letters · ⌫ back · Esc clear</p>
  </section>`;
}
