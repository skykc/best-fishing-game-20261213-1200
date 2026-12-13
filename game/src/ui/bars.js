// Counted bars: tension with its red zone, stamina, power and the bite window.
import { clamp } from '../core/mathx.js';
import { text } from './text.js';
export function bar(ctx, x, y, w, h, ratio, colour, label, valueText) {
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = colour; ctx.fillRect(x, y, w * clamp(ratio, 0, 1), h);
  ctx.strokeStyle = '#fff8e7'; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
  text(ctx, label, x, y - 5, 13, '#fff8e7');
  text(ctx, valueText, x + w, y - 5, 13, '#ffd166', 'right');
}
export function tensionBar(ctx, x, y, w, tensionKg, lineKg) {
  const ratio = clamp(tensionKg / lineKg, 0, 1);
  ctx.fillStyle = '#2a9d8f'; ctx.fillRect(x, y, w * 0.55, 18);
  ctx.fillStyle = '#ffb703'; ctx.fillRect(x + w * 0.55, y, w * 0.27, 18);
  ctx.fillStyle = '#e63946'; ctx.fillRect(x + w * 0.82, y, w * 0.18, 18);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x + w * ratio - 3, y - 5, 6, 28);
  ctx.strokeStyle = '#fff8e7'; ctx.strokeRect(x, y, w, 18);
  text(ctx, 'LINE TENSION', x, y - 8, 14, '#fff8e7');
  text(ctx, tensionKg.toFixed(1) + ' / ' + lineKg.toFixed(1) + ' kg' +
    (ratio > 0.82 ? '  RED ZONE!' : ''), x + w, y - 8, 14,
    ratio > 0.82 ? '#ff5964' : '#ffd166', 'right');
}
