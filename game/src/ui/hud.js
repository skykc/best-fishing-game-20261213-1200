// Top HUD: title rule, clock, weather, ground, gear, purse and the day
// totals. Footer strip prints the counted scale on every frame.
import { INK, PAPER, BRASS, BRASS_LIGHT, VERMILION } from '../feel/palette.js';
import { VIEW, FOOTER } from '../config.js';
import { timeLabel, dayLabel } from '../systems/clock.js';
import { groundName } from '../data/waters.js';
import { totals, scoreBreakdown } from '../systems/logbook.js';
import { hotSpecies, trendArrow } from '../systems/market.js';

export function panel(ctx, x, y, w, h, alpha = 0.92) {
  ctx.fillStyle = `rgba(244,234,210,${alpha})`;
  ctx.strokeStyle = BRASS; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();
}
export function drawHud(ctx, state) {
  panel(ctx, 14, 12, 1252, 86);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 30px Georgia';
  ctx.fillText('TIDELEDGER', 30, 48);
  ctx.font = 'italic 15px Georgia';
  ctx.fillText('Every cast is priced before it lands.', 30, 72);
  ctx.font = 'bold 17px Georgia'; ctx.textAlign = 'right';
  ctx.fillText(`${dayLabel(state.clock)} · ${timeLabel(state.clock)}`, 1250, 40);
  ctx.font = '14px Georgia';
  ctx.fillText(`${state.clock.weather.name} (bite ${state.clock.weather.bite >= 0 ? '+' : ''}${state.clock.weather.bite}%) · ${state.clock.weather.note}`, 1250, 62);
  ctx.fillText(`Purse ${state.coins}c · casts ${state.casts} · landed ${state.landed} · lost ${state.lost}`, 1250, 84);
  ctx.textAlign = 'left'; ctx.font = 'bold 15px Georgia';
  ctx.fillText(`Ground: ${groundName(state.water, state.band)} · clarity ${state.water.clarity}% · current ${state.water.current}/9`, 430, 40);
  ctx.font = '14px Georgia';
  ctx.fillText(`Bait: ${state.bait.name} (+${state.bait.bonus}% match) · Rod: ${state.rod.name} (power ×${state.rod.power})`, 430, 62);
  const t = totals(state.book);
  ctx.fillText(`Today: ${t.count} fish · ${t.kg} kg · ${t.coins}c · forms seen ${state.book.formsSeen.size}/576`, 430, 84);
  drawHotStrip(ctx, state);
  drawFooter(ctx, state);
}
function drawHotStrip(ctx, state) {
  const hot = hotSpecies(state.prices, 4);
  panel(ctx, 14, 106, 560, 34, 0.88);
  ctx.font = 'bold 13px Georgia'; ctx.textAlign = 'left'; ctx.fillStyle = INK;
  ctx.fillText(`MARKET ${timeLabel(state.clock)} — HOT:`, 26, 128);
  let x = 196;
  for (const h of hot) {
    ctx.fillStyle = h.mult >= 1.8 ? VERMILION : INK;
    const label = `${h.name} ${h.perKg}c/kg ${trendArrow(h.mult)} ×${h.mult.toFixed(1)}`;
    ctx.fillText(label, x, 128);
    x += ctx.measureText(label).width + 18;
    if (x > 540) break;
  }
  ctx.fillStyle = BRASS_LIGHT;
}
function drawFooter(ctx, state) {
  ctx.fillStyle = 'rgba(7,48,60,0.92)';
  ctx.fillRect(0, VIEW.h - 30, VIEW.w, 30);
  ctx.fillStyle = PAPER; ctx.font = 'bold 12px Georgia'; ctx.textAlign = 'center';
  const score = scoreBreakdown(state.book, state.ordersDone);
  ctx.fillText(`${FOOTER}  ·  SCORE ${score.total}`, VIEW.w / 2, VIEW.h - 10);
}
export function drawBanner(ctx, state) {
  if (state.bannerTimer <= 0 || !state.banner) return;
  ctx.font = 'bold 40px Georgia'; ctx.textAlign = 'center';
  const w = ctx.measureText(state.banner).width + 56;
  panel(ctx, (VIEW.w - w) / 2, 150, w, 62, 0.94);
  ctx.fillStyle = INK;
  ctx.fillText(state.banner, VIEW.w / 2, 192);
}
export function drawLog(ctx, state) {
  panel(ctx, 14, 470, 404, 212, 0.88);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 15px Georgia';
  ctx.fillText('PIER LOG — latest entries', 28, 494);
  ctx.font = '13px Georgia';
  state.log.slice(0, 7).forEach((line, i) => {
    ctx.fillText(line.length > 58 ? line.slice(0, 57) + '…' : line, 28, 518 + i * 22);
  });
}
