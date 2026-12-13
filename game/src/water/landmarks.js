// Lantern Cove landmarks: lighthouse, bell tower, market roofs and boats.
export function drawLandmarks(ctx, state, horizon) {
  // distant headland
  ctx.fillStyle = '#386641';
  ctx.beginPath(); ctx.moveTo(0, horizon); ctx.lineTo(0, horizon - 92);
  ctx.lineTo(230, horizon - 150); ctx.lineTo(430, horizon); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2d6a4f';
  ctx.beginPath(); ctx.moveTo(880, horizon); ctx.lineTo(1060, horizon - 118);
  ctx.lineTo(1280, horizon - 70); ctx.lineTo(1280, horizon); ctx.closePath(); ctx.fill();
  // lighthouse on the left headland
  ctx.fillStyle = '#f1faee'; ctx.fillRect(150, horizon - 268, 34, 128);
  ctx.fillStyle = '#e63946';
  ctx.fillRect(150, horizon - 238, 34, 24); ctx.fillRect(150, horizon - 190, 34, 24);
  ctx.fillRect(144, horizon - 292, 46, 26);
  ctx.fillStyle = '#ffd60a'; ctx.beginPath();
  ctx.arc(167, horizon - 279, 9, 0, 7); ctx.fill();
  if (state.minutes > 1020) {
    ctx.fillStyle = 'rgba(255,214,10,0.18)';
    ctx.beginPath(); ctx.moveTo(167, horizon - 279);
    ctx.lineTo(760, horizon - 120); ctx.lineTo(760, horizon + 30); ctx.closePath(); ctx.fill();
  }
  // bell tower above the market roofs, right side
  ctx.fillStyle = '#8d6e63'; ctx.fillRect(1128, horizon - 196, 44, 196);
  ctx.fillStyle = '#5d4037';
  ctx.beginPath(); ctx.moveTo(1116, horizon - 196); ctx.lineTo(1150, horizon - 252);
  ctx.lineTo(1184, horizon - 196); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffb703';
  ctx.beginPath(); ctx.arc(1150, horizon - 168, 17, 0, 7); ctx.fill();
  ctx.fillRect(1146, horizon - 148, 8, 16);
  for (let i = 0; i < 5; i++) {
    const x = 930 + i * 62;
    ctx.fillStyle = ['#e07a5f', '#f2cc8f', '#81b29a', '#e07a5f', '#f2cc8f'][i];
    ctx.fillRect(x, horizon - 52, 54, 52);
    ctx.fillStyle = '#9d0208';
    ctx.beginPath(); ctx.moveTo(x - 4, horizon - 52); ctx.lineTo(x + 27, horizon - 84);
    ctx.lineTo(x + 58, horizon - 52); ctx.closePath(); ctx.fill();
  }
  // two moored boats bobbing
  for (const [bx, colour] of [[620, '#e63946'], [820, '#ffb703']]) {
    const by = horizon + 26 + Math.sin(state.t * 1.6 + bx) * 4;
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 86, by);
    ctx.lineTo(bx + 68, by + 22); ctx.lineTo(bx + 16, by + 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx + 42, by); ctx.lineTo(bx + 42, by - 62); ctx.stroke();
    ctx.fillStyle = '#fff8e7';
    ctx.beginPath(); ctx.moveTo(bx + 42, by - 62); ctx.lineTo(bx + 42, by - 6);
    ctx.lineTo(bx + 76, by - 6); ctx.closePath(); ctx.fill();
  }
}
