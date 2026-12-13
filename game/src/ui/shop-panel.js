// Anka's stall: sell the day, buy rods and baits with counted stats.
import { BAITS } from '../data/baits.js';
import { RODS } from '../data/rods.js';
import { logTotals } from '../systems/logbook.js';
import { coins } from '../core/format.js';
import { panel, text } from './text.js';
export function drawShopPanel(ctx, state) {
  panel(ctx, 452, 196, 816, 392, 'rgba(8,28,20,0.93)', '#2a9d8f');
  const t = logTotals(state);
  text(ctx, 'ANKA\'S STALL + BIMO\'S BUYING TABLE', 476, 228, 22, '#ffd166');
  text(ctx, 'Coins ' + coins(state.coins) + ' · unsold ' + t.unsold + ' fish worth ' +
    coins(t.unsoldValue) + (state.bellRung ? ' → half price now' : ' → full price before 18:00') +
    ' · press S to sell all', 476, 254, 16.5, '#fff8e7');
  text(ctx, 'RODS (R cycles owned, SHIFT+R buys next)', 476, 286, 16, '#a7f3d0');
  RODS.slice(0, 5).forEach((rod, i) => {
    const owned = state.ownedRods.includes(i);
    text(ctx, (i === state.rod ? '▶ ' : '  ') + rod.name + ' — ' + rod.power +
      ' m cast, ' + rod.lineKg + ' kg line — ' + (owned ? 'OWNED' : rod.price + 'c'),
      476, 312 + i * 24, 15.5, i === state.rod ? '#ffd60a' : '#fff8e7');
  });
  text(ctx, 'BAITS (B cycles owned, SHIFT+B buys next)', 860, 286, 16, '#a7f3d0');
  BAITS.slice(0, 5).forEach((bait, i) => {
    const owned = state.ownedBaits.includes(i);
    text(ctx, (i === state.bait ? '▶ ' : '  ') + bait.name + ' +' + bait.bonus +
      '% — ' + (owned ? 'OWNED' : bait.price + 'c'),
      860, 312 + i * 24, 15, i === state.bait ? '#ffd60a' : '#fff8e7');
  });
  text(ctx, 'TODAY\'S UNSOLD, READY FOR BIMO', 476, 448, 15, '#a7f3d0');
  state.log.filter((e) => !e.sold).slice(-4).forEach((e, i) => {
    text(ctx, '#' + e.n + ' ' + e.name + ' — ' + e.kg.toFixed(2) + ' kg, ' +
      e.cm + ' cm, ' + e.value + 'c', 476 + (i % 2) * 400, 472 + Math.floor(i / 2) * 24,
      15, '#fff8e7');
  });
  const nextRod = RODS.find((r, i) => !state.ownedRods.includes(i));
  const nextBait = BAITS.find((b, i) => !state.ownedBaits.includes(i));
  text(ctx, 'Next rod: ' + (nextRod ? nextRod.name + ' ' + nextRod.price + 'c' : 'all owned') +
    ' · Next bait: ' + (nextBait ? nextBait.name + ' ' + nextBait.price + 'c' : 'all owned') +
    ' · ' + RODS.length + ' rods, ' + BAITS.length + ' baits in the stall book',
    476, 552, 15.5, '#ffd6a5');
}
