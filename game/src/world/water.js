// Water: layered teal with moving light bands, depth-band guide lines with
// metre labels (the rule made visible), reeds and the sun path.
import { TEAL_DEEP, TEAL, TEAL_LIGHT, FOAM } from '../feel/palette.js';
import { VIEW } from '../config.js';
import { DEPTH_BANDS } from '../data/waters.js';

export function drawWater(ctx, state, light) {
  const g = ctx.createLinearGradient(0, VIEW.waterline, 0, VIEW.h);
  g.addColorStop(0, TEAL_LIGHT); g.addColorStop(0.35, TEAL); g.addColorStop(1, TEAL_DEEP);
  ctx.fillStyle = g; ctx.fillRect(0, VIEW.waterline, VIEW.w, VIEW.h - VIEW.waterline);
  // sun path shimmer
  ctx.fillStyle = `rgba(255,205,140,${0.10 + light * 0.14})`;
  for (let i = 0; i < 26; i++) {
    const y = VIEW.waterline + 8 + i * 15;
    const w = 30 + i * 7 + Math.sin(state.time * 2 + i * 1.7) * 14;
    const x = 180 + (state.clock.hour - 5) * 52 - w / 2 + Math.sin(state.time + i) * 8;
    ctx.fillRect(x, y, w, 3);
  }
  // wave strokes
  ctx.strokeStyle = 'rgba(207,232,228,0.35)'; ctx.lineWidth = 2;
  for (let row = 0; row < 9; row++) {
    const y = VIEW.waterline + 18 + row * 44;
    for (let i = 0; i < 12; i++) {
      const x = ((i * 131 + row * 47 + state.time * (10 + row * 2)) % 1360) - 40;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 16, y - 4, x + 34, y); ctx.stroke();
    }
  }
  // depth band guides on the right edge
  ctx.font = '11px Georgia'; ctx.textAlign = 'right';
  DEPTH_BANDS.forEach((band, i) => {
    const y = VIEW.waterline + 34 + i * 72;
    const active = state.band === i;
    ctx.strokeStyle = active ? 'rgba(232,196,118,0.85)' : 'rgba(207,232,228,0.22)';
    ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.moveTo(430, y); ctx.lineTo(1264, y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = active ? '#e8c476' : FOAM;
    ctx.fillText(`${band.name} ${band.metres}${active ? ' ◀ YOU' : ''}`, 1264, y - 6);
  });
  // reeds left
  ctx.strokeStyle = '#2e5d4a'; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const x = 18 + i * 13;
    const sway = Math.sin(state.time * 1.4 + i) * 4;
    ctx.beginPath(); ctx.moveTo(x, VIEW.h - 60);
    ctx.quadraticCurveTo(x + sway, VIEW.waterline + 90, x + sway * 2, VIEW.waterline + 34 + (i % 4) * 12);
    ctx.stroke();
  }
}
