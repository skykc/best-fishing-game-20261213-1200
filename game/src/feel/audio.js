// Tiny WebAudio cues: cast whoosh, bite plink, reel clicks, market bell,
// landing thud. Created lazily on first input so browsers allow it.
let ctx = null;
export function ensureAudio() {
  if (!ctx && typeof window !== 'undefined' && window.AudioContext) {
    ctx = new window.AudioContext();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  if (!ctx) return;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
}
export const sfx = {
  cast: () => tone(620, 0.28, 'sine', 0.05, -420),
  splash: () => tone(240, 0.18, 'triangle', 0.07, -120),
  bite: () => { tone(1180, 0.12, 'sine', 0.1); setTimeout(() => tone(1180, 0.12, 'sine', 0.1), 130); },
  reel: () => tone(1900, 0.03, 'square', 0.015),
  snap: () => tone(1400, 0.3, 'sawtooth', 0.09, -1200),
  land: () => { tone(180, 0.25, 'triangle', 0.12, -60); tone(880, 0.3, 'sine', 0.07); },
  bell: () => { tone(1560, 0.7, 'sine', 0.09); tone(2090, 0.5, 'sine', 0.05); },
  coin: () => tone(1560, 0.14, 'square', 0.04),
};
