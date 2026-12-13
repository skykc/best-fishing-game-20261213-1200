// Fight and cast readouts: every number of the chain, on screen, counted.
import { RODS } from '../data/rods.js';
import { bar, tensionBar } from './bars.js';
import { panel, text, shadowText } from './text.js';
import { tensionZone } from '../systems/fight.js';
export function drawChainPanel(ctx, state) {
  panel(ctx, 12, 196, 356, 196, 'rgba(3,30,44,0.82)'); // Mara stands clear of it
  text(ctx, 'THE CHAIN, COUNTED', 28, 222, 17, '#ffd166');
  if (state.mode === 'power') {
    bar(ctx, 28, 262, 324, 20, state.power / 100, '#ffb703',
      'CAST POWER (sweet ring at 78%)', Math.round(state.power) + '%');
    ctx.fillStyle = '#2a9d8f'; ctx.fillRect(28 + 324 * 0.72, 262, 324 * 0.12, 20);
    text(ctx, 'Release SPACE in the green ring for accuracy.', 28, 312, 16, '#fff8e7');
  } else {
    text(ctx, 'CAST ' + state.castDist.toFixed(1) + ' m · accuracy ' + state.accuracy + '%',
      28, 248, 18, '#ffffff');
  }
  if (state.mode === 'wait') {
    text(ctx, 'Bobber down in about ' + Math.max(0, state.biteIn).toFixed(1) + ' s (bite rate applied)',
      28, 282, 16, '#a8dadc');
    text(ctx, 'Depth under the bobber counts toward rarer fish.', 28, 308, 15, '#ffe8c2');
  }
  if (state.mode === 'bite') {
    bar(ctx, 28, 286, 324, 22, state.biteLeftMs / state.biteWindowMs, '#e63946',
      'STRIKE WINDOW', Math.round(state.biteLeftMs) + ' / ' + state.biteWindowMs + ' ms');
    shadowText(ctx, 'BITE! SPACE!', 190, 352, 34, '#ff5964', 'center');
  }
  if ((state.mode === 'fight' || state.mode === 'landed') && state.fish) {
    const f = state.fish;
    text(ctx, f.name.toUpperCase() + ' (' + f.rarity + ')', 28, 272, 18, '#ffd60a');
    text(ctx, 'est. ' + f.kg.toFixed(2) + ' kg · ' + f.cm + ' cm · worth ' + f.value + 'c',
      28, 292, 15.5, '#ffe8c2');
    tensionBar(ctx, 28, 324, 324, state.tensionKg, RODS[state.rod].lineKg);
    bar(ctx, 28, 364, 324, 14, state.stamina / 100, '#2a9d8f',
      'FISH STAMINA', Math.round(state.stamina) + '%');
    text(ctx, 'fish ' + state.fishDist.toFixed(1) + ' m out · zone ' + tensionZone(state) +
      ' · hook ' + state.hookQuality + '%', 250, 272, 14, '#a8dadc');
  }
  if (state.mode === 'aim')
    text(ctx, 'SPACE starts the cast. Farther + accurate = rarer fish.', 28, 282, 16, '#a8dadc');
}
