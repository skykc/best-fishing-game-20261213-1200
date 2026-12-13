// The bite: a shrinking millisecond window Mara must strike inside.
import { biteRate } from './bite-rate.js';
import { clamp } from '../core/mathx.js';
export function tickWait(state, dt, rng) {
  const { rate } = biteRate(state);
  state.biteIn -= dt * rate;
  if (state.biteIn <= 0) {
    state.mode = 'bite';
    state.biteWindowMs = Math.round(clamp(950 - state.castDist * 6, 420, 950));
    state.biteLeftMs = state.biteWindowMs;
    state.message = 'BITE! Strike with SPACE inside ' + state.biteWindowMs + ' ms!';
    state.splashT = 0.6;
  }
}
export function tickBite(state, dt) {
  state.biteLeftMs -= dt * 1000;
  if (state.biteLeftMs <= 0) {
    state.mode = 'aim'; state.escapes += 1;
    state.message = 'Too slow — the fish spat the ' + 'bait and the window closed.';
    return false;
  }
  return true;
}
export function hookQualityOf(state) {
  return Math.round(clamp((state.biteLeftMs / state.biteWindowMs) * 100, 5, 100));
}
