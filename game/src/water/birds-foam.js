// Gulls over the cove and foam rings where the line meets the water.
export function drawBirds(ctx, state) {
  ctx.strokeStyle = 'rgba(20,40,60,0.8)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const x = ((i * 230 + state.t * 26) % 1400) - 60;
    const y = 96 + (i % 3) * 38 + Math.sin(state.t * 2 + i) * 8;
    const flap = Math.sin(state.t * 9 + i * 2) * 8;
    ctx.beginPath();
    ctx.moveTo(x - 18, y + flap); ctx.quadraticCurveTo(x, y - 8, x + 2, y);
    ctx.quadraticCurveTo(x + 8, y - 8, x + 24, y + flap); ctx.stroke();
  }
}
export function drawFoamRing(ctx, x, y, r, alpha) {
  ctx.strokeStyle = 'rgba(255,255,255,' + alpha + ')'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.32, 0, 0, 7); ctx.stroke();
}
