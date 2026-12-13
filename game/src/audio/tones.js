// Small WebAudio cues: cast whoosh, bite plink, reel clicks, the one bell.
let ctx = null;
function audio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  return ctx;
}
export function tone(freq, dur = 0.16, type = 'sine', gain = 0.08) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
}
export const sfx = {
  cast: () => tone(520, 0.22, 'triangle'),
  bite: () => { tone(1180, 0.12); setTimeout(() => tone(1560, 0.14), 90); },
  hooked: () => tone(330, 0.3, 'sawtooth', 0.05),
  landed: () => [523, 659, 784].forEach((f, i) => setTimeout(() => tone(f, 0.2), i * 110)),
  snapped: () => tone(140, 0.4, 'square', 0.06),
  bell: () => { tone(880, 1.6, 'sine', 0.12); tone(1320, 1.2, 'sine', 0.05); },
  coin: () => tone(1568, 0.18, 'triangle'),
};
