// The logbook page: today's counted catches and what the day is worth.
import { logTotals } from '../systems/logbook.js';
import { clockOf, coins } from '../core/format.js';
import { panel, text } from './text.js';
import { drawFish } from '../fish/fish-draw.js';
export function drawLogPanel(ctx, state) {
  panel(ctx, 452, 196, 816, 392, 'rgba(24,18,8,0.92)', '#ffd166');
  const t = logTotals(state);
  text(ctx, 'MARA\'S LOGBOOK — WHAT THE DAY IS WORTH', 476, 228, 22, '#ffd166');
  text(ctx, t.count + ' fish · ' + t.kg.toFixed(2) + ' kg · ' + t.species +
    ' species · total ' + coins(t.value) + ' · unsold ' + t.unsold + ' (' +
    coins(t.unsoldValue) + ') · sold ' + coins(state.soldCoins), 476, 254, 17, '#fff8e7');
  const rows = state.log.slice(-11).reverse();
  rows.forEach((e, i) => {
    const y = 288 + i * 27;
    drawFish(ctx, 512, y - 6, 44, e.colour, 0, 1);
    text(ctx, '#' + e.n + ' ' + e.name + (e.isRecord ? '  ★RECORD' : ''), 548, y, 16,
      e.isRecord ? '#ffd60a' : '#fff8e7');
    text(ctx, e.kg.toFixed(2) + ' kg · ' + e.cm + ' cm · ' + e.value + 'c · ' +
      clockOf(e.atMinute) + (e.sold ? ' · SOLD' : ''), 900, y, 15, '#a8dadc');
  });
  if (!rows.length) text(ctx, 'No fish yet — the bell is patient, the market is not.', 476, 300, 17, '#ffe8c2');
  text(ctx, 'S sell all to Chef Bimo · T shop · L back to the water', 476, 572, 15, '#ffd6a5');
}
