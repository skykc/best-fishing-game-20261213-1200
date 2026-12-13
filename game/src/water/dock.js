// The bell dock: planks, posts, lanterns, crates and Mara's bucket.
export function drawDock(ctx, state) {
  const y = 512;
  ctx.fillStyle = '#7f5539'; ctx.fillRect(0, y, 470, 26);
  ctx.fillStyle = '#9c6644';
  for (let x = 6; x < 470; x += 42) ctx.fillRect(x, y + 3, 36, 20);
  ctx.fillStyle = '#5d4037';
  for (const x of [36, 170, 310, 438]) ctx.fillRect(x, y + 20, 18, 150);
  // lantern posts along the dock
  for (const x of [70, 250, 430]) {
    ctx.fillStyle = '#3e2723'; ctx.fillRect(x, y - 118, 8, 118);
    const glow = state.minutes > 960 ? 0.5 : 0.16;
    ctx.fillStyle = 'rgba(255,183,3,' + glow + ')';
    ctx.beginPath(); ctx.arc(x + 4, y - 128, 30, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffb703'; ctx.fillRect(x - 6, y - 142, 20, 26);
    ctx.strokeStyle = '#3e2723'; ctx.strokeRect(x - 6, y - 142, 20, 26);
  }
  // crates, barrel and the day bucket
  ctx.fillStyle = '#b08968'; ctx.fillRect(28, y - 46, 52, 46); ctx.fillRect(86, y - 34, 42, 34);
  ctx.strokeStyle = '#7f5539'; ctx.strokeRect(28, y - 46, 52, 46);
  ctx.fillStyle = '#6d4c41';
  ctx.beginPath(); ctx.ellipse(150, y - 24, 24, 26, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4361ee'; ctx.fillRect(352, y - 38, 44, 38);
  ctx.fillStyle = '#90e0ef'; ctx.fillRect(352, y - 38, 44, 9);
}
