// A fish drawn to its species colour and size, leaping or swimming.
export function drawFish(ctx, x, y, size, colour, angle = 0, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(flip, 1);
  const L = size, H = size * 0.38;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(-L / 2, 0);
  ctx.quadraticCurveTo(-L * 0.1, -H, L * 0.32, -H * 0.55);
  ctx.quadraticCurveTo(L / 2, 0, L * 0.32, H * 0.55);
  ctx.quadraticCurveTo(-L * 0.1, H, -L / 2, 0); ctx.fill();
  // tail fin
  ctx.beginPath();
  ctx.moveTo(-L / 2 + 4, 0); ctx.lineTo(-L / 2 - L * 0.3, -H * 0.85);
  ctx.lineTo(-L / 2 - L * 0.22, 0); ctx.lineTo(-L / 2 - L * 0.3, H * 0.85);
  ctx.closePath(); ctx.fill();
  // dorsal + belly shine + stripes
  ctx.beginPath();
  ctx.moveTo(-L * 0.15, -H * 0.72); ctx.lineTo(L * 0.08, -H * 1.25);
  ctx.lineTo(L * 0.2, -H * 0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath(); ctx.ellipse(L * 0.05, H * 0.28, L * 0.3, H * 0.34, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.lineWidth = Math.max(2, size / 26);
  for (const fx of [-0.22, -0.02, 0.16]) {
    ctx.beginPath(); ctx.moveTo(L * fx, -H * 0.62);
    ctx.quadraticCurveTo(L * (fx + 0.06), 0, L * fx, H * 0.62); ctx.stroke();
  }
  // eye and mouth where the hook holds
  ctx.fillStyle = '#10222e';
  ctx.beginPath(); ctx.arc(L * 0.34, -H * 0.18, Math.max(3, size / 22), 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(L * 0.36, -H * 0.26, Math.max(1.4, size / 48), 0, 7); ctx.fill();
  ctx.strokeStyle = '#10222e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(L * 0.44, H * 0.12, size / 16, 0.4, 2.4); ctx.stroke();
  ctx.restore();
}
export function fishSizePx(kg) { return 54 + Math.cbrt(kg) * 52; }
