// Full panels: market board (all 36 prices), logbook + orders, tackle shop,
// season table. Each panel is a screenshot-worthy system on its own.
import { INK, VERMILION, GREEN, BRASS } from '../feel/palette.js';
import { panel } from './hud.js';
import { SPECIES } from '../data/species.js';
import { BAITS, RODS } from '../data/gear.js';
import { SEASONS } from '../data/marketfolk.js';
import { trendArrow } from '../systems/market.js';
import { orderLabel } from '../systems/orders.js';
import { totals, scoreBreakdown, bestLine } from '../systems/logbook.js';
import { rarityName, rarityColor } from '../feel/palette.js';
import { LEGENDARY } from '../data/legendary.js';

export function drawMarketPanel(ctx, state) {
  panel(ctx, 300, 120, 680, 548, 0.97);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 26px Georgia';
  ctx.fillText(`MARKET BOARD — prices re-rolled at ${String(state.clock.hour).padStart(2, '0')}:00`, 330, 158);
  ctx.font = 'italic 14px Georgia';
  ctx.fillText('Hot fish (×1.8+) bite warier. Fish the board first, then the water. [M] close', 330, 182);
  const rows = SPECIES.map((sp) => ({ sp, p: state.prices.get(sp.name) }))
    .sort((a, b) => b.p.mult - a.p.mult);
  ctx.font = '14.5px Georgia';
  rows.forEach((row, i) => {
    const col = i < 18 ? 0 : 1;
    const x = 330 + col * 330;
    const y = 212 + (i % 18) * 25;
    ctx.fillStyle = rarityColor(row.sp.rarity);
    ctx.fillText('●', x, y);
    ctx.fillStyle = row.p.mult >= 1.8 ? VERMILION : INK;
    ctx.fillText(`${row.sp.name}`, x + 20, y);
    ctx.textAlign = 'right';
    ctx.fillText(`${row.p.perKg}c/kg ${trendArrow(row.p.mult)} ×${row.p.mult.toFixed(1)}`, x + 310, y);
    ctx.textAlign = 'left';
  });
}
export function drawLogPanel(ctx, state) {
  panel(ctx, 240, 120, 800, 548, 0.97);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 26px Georgia';
  ctx.fillText('THE TIDE LEDGER — today’s entries', 272, 158);
  const t = totals(state.book);
  ctx.font = '15px Georgia';
  ctx.fillText(`${t.count} fish · ${t.kg} kg · ${t.coins}c · forms ${state.book.formsSeen.size}/576 · legendary ${state.book.legendaryLanded.length}/12   [L] close`, 272, 184);
  ctx.font = '14.5px Georgia';
  const lines = [...state.book.lines].slice(-12).reverse();
  lines.forEach((l, i) => {
    const y = 216 + i * 25;
    ctx.fillStyle = rarityColor(l.rarity); ctx.fillText('●', 272, y);
    ctx.fillStyle = INK;
    ctx.fillText(`${l.hour}  ${l.name}${l.isRecord ? '  ★ RECORD' : ''}`, 294, y);
    ctx.textAlign = 'right';
    ctx.fillText(`${l.kg} kg · ${l.cm} cm · ${l.coins}c`, 1008, y);
    ctx.textAlign = 'left';
  });
  const oy = 216 + 12 * 25 + 14;
  ctx.font = 'bold 17px Georgia'; ctx.fillText('DOCK ORDERS', 272, oy);
  ctx.font = '14.5px Georgia';
  state.orders.forEach((o, i) => {
    ctx.fillStyle = o.done ? GREEN : INK;
    ctx.fillText(`${o.done ? '✓ PAID' : '○'} ${orderLabel(o)}`, 272, oy + 26 + i * 24);
  });
  const best = bestLine(state.book);
  ctx.fillStyle = INK; ctx.font = 'italic 14px Georgia';
  if (best) ctx.fillText(`Best line: ${best.name}, ${best.kg} kg, ${best.coins}c at ${best.hour}.`, 272, oy + 26 + 3 * 24 + 8);
  ctx.font = 'bold 14.5px Georgia';
  ctx.fillText(scoreBreakdown(state.book, state.ordersDone).formula, 272, 652);
}
export function drawShopPanel(ctx, state) {
  panel(ctx, 240, 120, 800, 548, 0.97);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 26px Georgia';
  ctx.fillText(`TACKLE SHOP — purse ${state.coins}c`, 272, 158);
  ctx.font = 'italic 14px Georgia';
  ctx.fillText('B cycles bait (match family = full bonus) · R buys the next rod · [S] close', 272, 182);
  ctx.font = 'bold 16px Georgia'; ctx.fillText('BAITS (18)', 272, 214);
  ctx.font = '14px Georgia';
  BAITS.forEach((b, i) => {
    const x = 272 + (i % 3) * 262, y = 240 + Math.floor(i / 3) * 26;
    ctx.fillStyle = i === state.baitIndex ? GREEN : INK;
    ctx.fillText(`${i === state.baitIndex ? '▶' : '·'} ${b.name} +${b.bonus}% ${b.cost}c`, x, y);
  });
  ctx.fillStyle = INK; ctx.font = 'bold 16px Georgia';
  ctx.fillText('RODS (14) — power raises the safe tension ceiling', 272, 424);
  ctx.font = '14px Georgia';
  RODS.forEach((r, i) => {
    const x = 272 + (i % 2) * 390, y = 450 + Math.floor(i / 2) * 26;
    ctx.fillStyle = i === state.rodIndex ? GREEN : INK;
    ctx.fillText(`${i === state.rodIndex ? '▶' : '·'} ${r.name} ×${r.power} power · ${r.cost}c`, x, y);
  });
}
export function drawSeasonPanel(ctx, state) {
  panel(ctx, 300, 150, 680, 470, 0.97);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 26px Georgia';
  ctx.fillText('SEASON LEDGER — 4 seasons × 7 days', 332, 190);
  ctx.font = '15px Georgia';
  SEASONS.forEach((s, i) => {
    const y = 236 + i * 62;
    ctx.fillStyle = i === state.clock.season ? GREEN : INK;
    ctx.font = 'bold 18px Georgia';
    ctx.fillText(`${i === state.clock.season ? '▶' : '·'} ${s.name}${i === state.clock.season ? ` — Day ${state.clock.day} of 7` : ''}`, 332, y);
    ctx.font = '14.5px Georgia'; ctx.fillStyle = INK;
    ctx.fillText(s.note + (s.priceBoost ? ` · prices ×${s.priceBoost}` : '') +
      (s.weightBoost ? ` · weights ×${s.weightBoost}` : '') +
      (s.fryBoost ? ` · fry ×${s.fryBoost}` : ''), 356, y + 24);
  });
  ctx.font = 'bold 16px Georgia';
  ctx.fillText(`Legendary landed: ${state.book.legendaryLanded.join(', ') || 'none yet — 12 wait in named waters'}`, 332, 236 + 4 * 62 + 6);
  ctx.font = '13.5px Georgia';
  ctx.fillText(LEGENDARY.slice(0, 6).map((l) => l.name).join(' · '), 332, 236 + 4 * 62 + 34);
  ctx.fillText(LEGENDARY.slice(6).map((l) => l.name).join(' · '), 332, 236 + 4 * 62 + 56);
  ctx.font = 'italic 14px Georgia';
  ctx.fillText('Enter sells the day and turns the page. [T] close', 332, 236 + 4 * 62 + 84);
  ctx.fillStyle = BRASS;
}
export function drawPanel(ctx, state) {
  if (state.panel === 'market') drawMarketPanel(ctx, state);
  else if (state.panel === 'log') drawLogPanel(ctx, state);
  else if (state.panel === 'shop') drawShopPanel(ctx, state);
  else if (state.panel === 'season') drawSeasonPanel(ctx, state);
}
export { rarityName };
