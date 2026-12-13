// Casting: power sets distance in metres, the sweet ring sets accuracy percent.
import { RODS } from '../data/rods.js';
import { clamp, round1 } from '../core/mathx.js';
export function startPower(state) { state.mode = 'power'; state.power = 0; state.powerDir = 1; }
export function tickPower(state, dt) {
  state.power += state.powerDir * dt * 85;
  if (state.power > 100) { state.power = 100; state.powerDir = -1; }
  if (state.power < 0) { state.power = 0; state.powerDir = 1; }
}
export function releaseCast(state, rng) {
  const rod = RODS[state.rod];
  const sweet = 78;
  state.accuracy = Math.round(clamp(100 - Math.abs(state.power - sweet) * 1.6, 8, 100));
  state.castDist = round1(4 + (rod.power - 4) * (state.power / 100) * (0.75 + state.accuracy / 400));
  state.casts += 1; state.mode = 'wait';
  state.biteIn = 1.2 + rng() * 4.5;
  state.bobberX = 430 + state.castDist * 11;
  state.bobberY = 468 + Math.sin(state.castDist) * 14;
  state.message = 'Cast ' + state.castDist.toFixed(1) + ' m at ' + state.accuracy +
    '% accuracy with ' + rod.name + '. Watch the bobber...';
  return state;
}
