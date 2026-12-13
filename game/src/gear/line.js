// The fishing line: slack curve while waiting, taut and humming in the fight.
export function drawLine(ctx, tip, target, taut) {
  ctx.strokeStyle = taut ? 'rgba(255,255,255,0.95)' : 'rgba(255,248,231,0.75)';
  ctx.lineWidth = taut ? 2.6 : 1.8;
  const sag = taut ? 6 : 66;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + target.x) / 2, Math.min(tip.y, target.y) + sag,
    target.x, target.y);
  ctx.stroke();
}
export function drawBobber(ctx, x, y, t, biting) {
  const bob = Math.sin(t * (biting ? 14 : 3)) * (biting ? 7 : 3);
  ctx.fillStyle = '#e63946';
  ctx.beginPath(); ctx.arc(x, y + bob, 11, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff8e7';
  ctx.beginPath(); ctx.arc(x, y + bob, 11, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = '#10222e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y + bob, 11, 0, 7); ctx.stroke();
  ctx.fillStyle = '#ffd60a'; ctx.fillRect(x - 2, y + bob - 24, 4, 14);
}
export function drawHook(ctx, x, y) {
  ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x, y, 10, -0.4, 3.6); ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(x + 8, y - 6, 5, 0, 7); ctx.fill();
}
