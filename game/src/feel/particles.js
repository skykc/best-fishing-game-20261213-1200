// Splashes, foam bursts and coin sparkles. Small, cheap, and they sell the
// weight of a landing fish better than any number.
export function splash(state, x, y, count = 26, color = '#cfe8e4') {
  for (let i = 0; i < count; i++) {
    state.particles.push({
      x, y, vx: (Math.random() - 0.5) * 190, vy: -Math.random() * 230 - 40,
      life: 0.7 + Math.random() * 0.5, color, r: 2 + Math.random() * 3.4,
    });
  }
}
export function coinBurst(state, x, y) {
  for (let i = 0; i < 18; i++) {
    state.particles.push({
      x, y, vx: (Math.random() - 0.5) * 150, vy: -Math.random() * 190 - 60,
      life: 0.9, color: '#e8c476', r: 3.2,
    });
  }
}
export function stepParticles(state, dt) {
  for (const p of state.particles) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 520 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
}
export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    ctx.globalAlpha = Math.min(1, p.life * 1.6);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
