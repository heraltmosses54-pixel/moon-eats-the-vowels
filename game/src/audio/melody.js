import { tone } from "./synth.js";
export function playMelody(notes = [523, 659, 784]) {
  notes.forEach((freq, i) => setTimeout(() => tone(freq, 0.2), i * 120));
}
