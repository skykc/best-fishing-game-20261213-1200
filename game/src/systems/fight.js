// The fight: fish stamina against line tension in kilograms, red zone snaps.
import { RODS } from '../data/rods.js';
import { clamp, round1 } from '../core/mathx.js';
export function startFight(state, fish) {
  state.fish = fish; state.mode = 'fight'; state.hooks += 1;
  state.fishDist = state.castDist; state.stamina = 100;
  state.tensionKg = round1(fish.kg * 0.35);
  state.message = 'HOOKED: ' + fish.name + ' (' + fish.rarity + ')! Hold SPACE to reel, ' +
    'release to give line. Red tension snaps the line.';
}
export function tickFight(state, dt, rng) {
  const rod = RODS[state.rod], fish = state.fish;
  const surge = Math.max(0, Math.sin(state.t * 1.7 + fish.fight)) * fish.fight * 0.16;
  if (state.reelHeld) {
    state.fishDist -= dt * (2.6 + rod.power / 22);
    state.tensionKg += dt * (1.5 + fish.kg * 0.22 + surge);
    state.stamina -= dt * (3.2 + state.tensionKg * 0.55);
  } else {
    state.fishDist += dt * (0.7 + surge);
    state.tensionKg -= dt * 2.4;
    state.stamina += dt * 1.1;
  }
  state.tensionKg = clamp(state.tensionKg, 0.2, rod.lineKg * 1.25);
  state.stamina = clamp(state.stamina, 0, 100);
  state.fishDist = clamp(state.fishDist, 0, 80);
  if (state.tensionKg >= rod.lineKg) return 'snapped';
  if (state.fishDist <= 2.2 || state.stamina <= 0) return 'landed';
  if (state.fishDist > rod.power + 16) return 'escaped';
  return 'fighting';
}
export function tensionZone(state) {
  const line = RODS[state.rod].lineKg;
  const ratio = state.tensionKg / line;
  return ratio > 0.82 ? 'RED' : ratio > 0.55 ? 'amber' : 'safe';
}
