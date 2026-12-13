// Small numeric helpers shared by every fishing system.
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const round1 = (v) => Math.round(v * 10) / 10;
export const round2 = (v) => Math.round(v * 100) / 100;
export function easeOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3); }
export function wave(t, speed, phase = 0) { return Math.sin(t * speed + phase); }
export function percent(part, whole) { return whole <= 0 ? 0 : Math.round((part / whole) * 100); }
