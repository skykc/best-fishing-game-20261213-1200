// Splash droplets and spray arcs when a fish breaks the surface.
export function drawSplash(ctx, x, y, t, power = 1) {
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI - Math.PI;
    const r = (18 + (i % 5) * 13) * power * (0.6 + t);
    const dx = Math.cos(a) * r, dy = Math.sin(a) * r * 0.72 - t * 26;
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 3.4 - (i % 3), 0, 7); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y + 4, 52 * power, 15 * power, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 8, 84 * power, 22 * power, 0, 0, 7); ctx.stroke();
}
