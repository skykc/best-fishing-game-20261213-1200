// The cove water: layered depth bands, sun glitter and moving wave lines.
import { SPOTS } from '../data/spots.js';
export function drawSea(ctx, state, W, H, horizon) {
  const spot = SPOTS[state.spot];
  const g = ctx.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, '#48cae4'); g.addColorStop(0.35, '#0096c7');
  g.addColorStop(0.75, '#023e8a'); g.addColorStop(1, '#03045e');
  ctx.fillStyle = g; ctx.fillRect(0, horizon, W, H - horizon);
  ctx.fillStyle = spot.hue + '55'; ctx.fillRect(0, horizon, W, 46);
  for (let row = 0; row < 9; row++) {
    const y = horizon + 18 + row * 30;
    ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 - row * 0.03) + ')';
    ctx.lineWidth = 2; ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const yy = y + Math.sin(x * 0.02 + state.t * 2 + row * 1.7) * 4;
      x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,214,10,0.35)';
  for (let i = 0; i < 42; i++) {
    const x = (i * 173 + Math.sin(state.t * 3 + i) * 26 + W) % W;
    ctx.fillRect(x, horizon + 8 + (i % 7) * 22, 26, 3);
  }
}
