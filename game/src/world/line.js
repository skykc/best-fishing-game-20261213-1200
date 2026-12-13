// Line, bobber and hook. Tension changes line colour and sag; a bite dips
// the bobber hard and rings the water so the moment is unmissable.
import { VERMILION, BRASS_LIGHT, FOAM } from '../feel/palette.js';
import { rodTip } from './pier.js';

export function drawLine(ctx, state) {
  if (state.phase === 'aim' && !state.fight) return;
  const tip = rodTip(state);
  const target = state.fight ? state.fishPos : state.bobber;
  const tension = state.fight ? state.fight.tension : 0.2;
  ctx.strokeStyle = tension > 0.88 ? VERMILION : tension > 0.72 ? '#e08a3c' : 'rgba(244,234,210,0.9)';
  ctx.lineWidth = tension > 0.72 ? 2.6 : 1.8;
  const sag = (1 - tension) * 60;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + target.x) / 2, Math.max(tip.y, target.y) + sag - 30, target.x, target.y);
  ctx.stroke();
}
export function drawBobber(ctx, state) {
  if (state.fight || state.phase === 'aim') return;
  const { x, y, dip } = state.bobber;
  const bobY = y + Math.sin(state.time * 2.4) * 3 + dip * 14;
  ctx.strokeStyle = 'rgba(207,232,228,0.7)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const r = 12 + i * 13 + ((state.time * 22 + i * 9) % 12);
    ctx.globalAlpha = 0.55 - i * 0.15;
    ctx.beginPath(); ctx.ellipse(x, y + 4, r, r * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = VERMILION;
  ctx.beginPath(); ctx.arc(x, bobY, 9, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath(); ctx.arc(x, bobY, 9, 0, Math.PI); ctx.fill();
  ctx.fillStyle = BRASS_LIGHT; ctx.fillRect(x - 1.5, bobY - 20, 3, 12);
  if (state.phase === 'bite') {
    ctx.fillStyle = VERMILION; ctx.font = 'bold 34px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('BITE! CLICK!', x, bobY - 44);
    ctx.strokeStyle = FOAM; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, y + 6, 46, 15, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
export function drawAim(ctx, state) {
  if (state.phase !== 'aim') return;
  const { x, y, dist, accuracy } = state.aim;
  ctx.strokeStyle = 'rgba(232,196,118,0.9)'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.ellipse(x, y, 30, 11, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f4ead2'; ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText(`CAST ${dist} m · accuracy ${accuracy}%`, x, y - 22);
}
