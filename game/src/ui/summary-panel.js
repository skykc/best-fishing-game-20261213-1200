// Day summary: species table, records, rival board and the final score parts.
import { speciesTable, logTotals } from '../systems/logbook.js';
import { scoreParts, SCORE_FORMULA } from '../systems/score.js';
import { rivalRows } from '../systems/rival-board.js';
import { nextOrder } from '../systems/orders-system.js';
import { panel, text, shadowText } from './text.js';
import { drawFish } from '../fish/fish-draw.js';
export function drawSummaryPanel(ctx, state) {
  panel(ctx, 452, 196, 816, 392, 'rgba(10,16,40,0.94)', '#ffd60a');
  const t = logTotals(state), s = scoreParts(state);
  shadowText(ctx, 'THE DAY, WEIGHED', 476, 230, 26, '#ffd60a');
  text(ctx, t.count + ' fish · ' + t.kg.toFixed(2) + ' kg · ' + t.species +
    ' species · ' + t.value + 'c of fish · biggest ' +
    (t.biggest ? t.biggest.name + ' ' + t.biggest.kg.toFixed(2) + ' kg' : '—'),
    476, 256, 16.5, '#fff8e7');
  text(ctx, 'SPECIES TABLE', 476, 286, 15, '#a8dadc');
  speciesTable(state).slice(0, 8).forEach((row, i) => {
    const y = 310 + i * 26;
    text(ctx, row.name, 476, y, 15, '#fff8e7');
    text(ctx, 'x' + row.count + ' · ' + row.kg.toFixed(2) + ' kg · best ' +
      row.best.toFixed(2) + ' · ' + row.value + 'c', 700, y, 14.5, '#ffd6a5');
  });
  text(ctx, 'DOCK BOARD', 952, 286, 15, '#a8dadc');
  rivalRows(state).slice(0, 8).forEach((row, i) => {
    text(ctx, (i + 1) + '. ' + row.name + ' ' + row.value + 'c (' + row.fish + ')',
      952, 310 + i * 26, 14.5, row.you ? '#ffd60a' : '#fff8e7');
  });
  const order = nextOrder(state);
  text(ctx, 'Orders done ' + state.ordersDone.length + '/12' +
    (order ? ' · next: ' + order.customer + ' wants ' + order.target + 'x ' +
      order.species + ' (' + order.progress + '/' + order.target + ', ' + order.reward + 'c)' : ''),
    476, 532, 15, '#a7f3d0');
  text(ctx, SCORE_FORMULA, 476, 554, 12.5, '#ffe8c2');
  shadowText(ctx, 'FINAL SCORE ' + s.total.toLocaleString('en-US') +
    '  (best ' + Math.max(state.bestScore, s.total).toLocaleString('en-US') + ')',
    476, 582, 23, '#ffd60a');
  if (t.biggest) drawFish(ctx, 1186, 512, 96, t.biggest.colour, -0.15, 1);
}
