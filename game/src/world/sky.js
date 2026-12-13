// Harbour-dusk sky: gradient bands, a low sun, gulls, distant masts and the
// market bell tower that rings when prices re-roll.
import { SKY_TOP, SKY_MID, SKY_LOW, INK } from '../feel/palette.js';
import { VIEW } from '../config.js';

export function drawSky(ctx, state, light) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.waterline);
  g.addColorStop(0, SKY_TOP); g.addColorStop(0.55, SKY_MID); g.addColorStop(1, SKY_LOW);
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW.w, VIEW.waterline);
  const sunX = 180 + (state.clock.hour - 5) * 52;
  const sunY = VIEW.waterline - 40 - light * 150;
  ctx.fillStyle = 'rgba(255,214,150,0.9)';
  ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,190,120,0.35)';
  ctx.beginPath(); ctx.arc(sunX, sunY, 58, 0, Math.PI * 2); ctx.fill();
  // distant headland + masts
  ctx.fillStyle = 'rgba(13,43,51,0.55)';
  ctx.beginPath(); ctx.moveTo(0, VIEW.waterline);
  ctx.lineTo(240, VIEW.waterline - 46); ctx.lineTo(520, VIEW.waterline - 18);
  ctx.lineTo(820, VIEW.waterline - 58); ctx.lineTo(1280, VIEW.waterline - 26);
  ctx.lineTo(1280, VIEW.waterline); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(13,43,51,0.7)'; ctx.lineWidth = 2;
  for (const mx of [300, 356, 940, 1010, 1120]) {
    ctx.beginPath(); ctx.moveTo(mx, VIEW.waterline - 8); ctx.lineTo(mx, VIEW.waterline - 84); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx, VIEW.waterline - 84); ctx.lineTo(mx + 26, VIEW.waterline - 14); ctx.stroke();
  }
  // bell tower, right side
  ctx.fillStyle = INK;
  ctx.fillRect(1188, VIEW.waterline - 128, 34, 128);
  ctx.beginPath(); ctx.moveTo(1182, VIEW.waterline - 128);
  ctx.lineTo(1205, VIEW.waterline - 162); ctx.lineTo(1228, VIEW.waterline - 128);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c476';
  ctx.beginPath(); ctx.arc(1205, VIEW.waterline - 104, 9, 0, Math.PI * 2); ctx.fill();
  // gulls
  ctx.strokeStyle = 'rgba(13,43,51,0.8)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const gx = ((i * 173 + state.time * (14 + i * 3)) % 1400) - 60;
    const gy = 58 + (i % 3) * 34 + Math.sin(state.time * 2 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(gx - 11, gy); ctx.quadraticCurveTo(gx - 4, gy - 7, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 7, gx + 11, gy); ctx.stroke();
  }
}
