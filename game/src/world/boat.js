// A moored market boat with crates and a lantern, bobbing on the right.
import { INK, BRASS_LIGHT } from '../feel/palette.js';
import { VIEW } from '../config.js';

export function drawBoat(ctx, state) {
  const bob = Math.sin(state.time * 1.3) * 4;
  const x = 1050, y = VIEW.waterline + 66 + bob;
  ctx.fillStyle = '#4a3423';
  ctx.beginPath();
  ctx.moveTo(x - 96, y); ctx.lineTo(x + 96, y); ctx.lineTo(x + 66, y + 34);
  ctx.lineTo(x - 62, y + 34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6d5138'; ctx.fillRect(x - 96, y - 8, 192, 10);
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 8, y - 8); ctx.lineTo(x + 8, y - 96); ctx.stroke();
  ctx.fillStyle = '#e8dfc4';
  ctx.beginPath(); ctx.moveTo(x + 12, y - 94); ctx.lineTo(x + 12, y - 18);
  ctx.lineTo(x + 74, y - 18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5c3a';
  ctx.fillRect(x - 78, y - 34, 40, 26); ctx.fillRect(x - 34, y - 28, 34, 20);
  ctx.fillStyle = BRASS_LIGHT;
  ctx.beginPath(); ctx.arc(x + 8, y - 104, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(232,196,118,0.22)';
  ctx.beginPath(); ctx.arc(x + 8, y - 104, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(244,234,210,0.85)';
  ctx.font = 'italic 12px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('market boat “Second Price”', x, y + 54);
}
