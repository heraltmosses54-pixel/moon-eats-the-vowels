let ctx = null;
export function ensureAudio() {
  if (!ctx) { try { ctx = new AudioContext(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function tone(freq, dur = 0.12, type = "sine", gain = 0.05) {
  const audio = ensureAudio();
  if (!audio) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, audio.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
  osc.connect(amp).connect(audio.destination);
  osc.start(); osc.stop(audio.currentTime + dur);
}
