import { tone } from "./synth.js";
export const cuePlace = () => tone(660, 0.08, "triangle");
export const cueGood = () => { tone(784, 0.14); setTimeout(() => tone(1046, 0.18), 90); };
export const cueBad = () => tone(196, 0.22, "sawtooth", 0.035);
export const cueEat = () => tone(330, 0.25, "sine", 0.045);
export const cuePower = () => tone(880, 0.16, "triangle");
export const cueWin = () => [523, 659, 784, 1046].forEach((f, i) =>
  setTimeout(() => tone(f, 0.25), i * 130));
