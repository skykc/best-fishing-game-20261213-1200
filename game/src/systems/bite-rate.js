// Bite rate in plain sight: spot x phase x weather x bait, all printed in the HUD.
import { SPOTS } from '../data/spots.js';
import { BAITS } from '../data/baits.js';
import { WEATHER } from '../data/weather.js';
import { phaseAt } from '../core/clock.js';
export function biteRate(state) {
  const spot = SPOTS[state.spot], phase = phaseAt(state.minutes);
  const weather = WEATHER[state.weather], bait = BAITS[state.bait];
  const rate = spot.bite * phase.bite * weather.bite * (1 + bait.bonus / 100);
  return { rate, spot, phase, weather, bait };
}
export function biteRateText(state) {
  const b = biteRate(state);
  return 'BITE x' + b.rate.toFixed(2) + ' = spot ' + b.spot.bite.toFixed(2) +
    ' x ' + b.phase.name + ' ' + b.phase.bite.toFixed(2) +
    ' x ' + b.weather.name + ' ' + b.weather.bite.toFixed(2) +
    ' x bait +' + b.bait.bonus + '%';
}
