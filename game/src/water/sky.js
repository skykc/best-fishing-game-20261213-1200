// Sky by market-day phase: sun path, lantern glow and drifting cloud bands.
import { phaseAt } from '../core/clock.js';
import { clamp } from '../core/mathx.js';
export function drawSky(ctx, state, W, horizon) {
  const phase = phaseAt(state.minutes);
  const g = ctx.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, state.minutes > 1080 ? '#173a5e' : '#7ec8e3');
  g.addColorStop(0.65, phase.sky); g.addColorStop(1, '#ffe8c2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, horizon);
  const dayT = clamp((state.minutes - 300) / 840, 0, 1);
  const sunX = 140 + dayT * 980, sunY = horizon - 60 - Math.sin(dayT * Math.PI) * 240;
  ctx.fillStyle = state.minutes > 1080 ? '#f4f1de' : '#ffd60a';
  ctx.beginPath(); ctx.arc(sunX, sunY, state.minutes > 1080 ? 26 : 38, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,214,10,0.25)';
  ctx.beginPath(); ctx.arc(sunX, sunY, 64, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 7; i++) {
    const cx = ((i * 211 + state.t * (6 + i)) % (W + 220)) - 110;
    const cy = 52 + (i % 3) * 44;
    ctx.beginPath(); ctx.ellipse(cx, cy, 62, 17, 0, 0, 7);
    ctx.ellipse(cx + 42, cy + 6, 44, 13, 0, 0, 7); ctx.fill();
  }
}
