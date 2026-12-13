// Grounds strip: all 24 waters as a harbour chart, current water lit,
// legendary waters marked. Keys 1–6 jump regions; Q/E change depth band.
import { INK, BRASS, VERMILION } from '../feel/palette.js';
import { WATERS } from '../data/waters.js';
import { LEGENDARY } from '../data/legendary.js';
import { panel } from './hud.js';

export function drawGrounds(ctx, state) {
  panel(ctx, 590, 106, 676, 34, 0.88);
  ctx.font = 'bold 12px Georgia'; ctx.textAlign = 'left'; ctx.fillStyle = INK;
  ctx.fillText('24 WATERS × 5 BANDS = 120 GROUNDS', 602, 128);
  const legendWaters = new Set(LEGENDARY.map((l) => l.water));
  WATERS.forEach((w, i) => {
    const x = 880 + i * 15.4;
    const active = w.name === state.water.name;
    ctx.fillStyle = active ? VERMILION : legendWaters.has(w.name) ? BRASS : 'rgba(13,43,51,0.45)';
    ctx.beginPath(); ctx.arc(x, 122, active ? 6 : 4, 0, Math.PI * 2); ctx.fill();
  });
}
