// The pier, the angler (Maren the ledger-keeper), crates, lantern and the
// net. The rod bends with tension so the fight reads at a glance.
import { INK, BRASS, BRASS_LIGHT, PAPER } from '../feel/palette.js';
import { VIEW } from '../config.js';

export function rodTip(state) {
  const bend = state.fight ? state.fight.tension * 46 : 8;
  return { x: 392, y: VIEW.pierY - 196 + bend };
}
export function drawPier(ctx, state) {
  const y = VIEW.pierY;
  // planks
  ctx.fillStyle = '#5a4230'; ctx.fillRect(0, y, 430, 16);
  ctx.fillStyle = '#6d5138';
  for (let x = 0; x < 430; x += 54) ctx.fillRect(x + 2, y + 2, 50, 12);
  ctx.fillStyle = '#42301f';
  for (const px of [36, 150, 264, 386]) ctx.fillRect(px, y + 16, 16, 150);
  // crates + barrel + lantern post
  ctx.fillStyle = '#7a5c3a'; ctx.fillRect(28, y - 44, 58, 44); ctx.fillRect(92, y - 32, 46, 32);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(28, y - 44, 58, 44); ctx.strokeRect(92, y - 32, 46, 32);
  ctx.fillStyle = '#8a6a44';
  ctx.beginPath(); ctx.ellipse(168, y - 24, 22, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.beginPath(); ctx.ellipse(168, y - 24, 22, 8, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = INK; ctx.fillRect(214, y - 118, 6, 118);
  ctx.fillStyle = BRASS_LIGHT;
  ctx.beginPath(); ctx.arc(217, y - 128, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(232,196,118,0.25)';
  ctx.beginPath(); ctx.arc(217, y - 128, 30, 0, Math.PI * 2); ctx.fill();
  drawAngler(ctx, state);
}
function drawAngler(ctx, state) {
  const x = 318, y = VIEW.pierY;
  const lean = state.fight ? state.fight.tension * 14 : 3;
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  // legs + coat
  ctx.beginPath(); ctx.moveTo(x, y - 62); ctx.lineTo(x - 14, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 62); ctx.lineTo(x + 18, y); ctx.stroke();
  ctx.fillStyle = '#274b5c';
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 58); ctx.lineTo(x - 8 + lean, y - 128);
  ctx.lineTo(x + 18 + lean, y - 128); ctx.lineTo(x + 24, y - 58);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = BRASS; ctx.fillRect(x - 14 + lean * 0.6, y - 84, 34, 6); // belt
  // head + hat
  ctx.fillStyle = '#e0b48f';
  ctx.beginPath(); ctx.arc(x + 6 + lean, y - 142, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x - 14 + lean, y - 156, 42, 6);
  ctx.fillRect(x - 4 + lean, y - 172, 24, 17);
  // arms to rod grip
  ctx.strokeStyle = '#274b5c'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x + 12 + lean, y - 118); ctx.lineTo(x + 44, y - 96); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 8 + lean, y - 110); ctx.lineTo(x + 30, y - 84); ctx.stroke();
  // rod
  const tip = rodTip(state);
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 18, y - 78);
  ctx.quadraticCurveTo(x + 66, y - 168, tip.x, tip.y); ctx.stroke();
  ctx.fillStyle = PAPER; ctx.font = 'italic 13px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('Maren, keeper of the Tide Ledger', 24, y + 38);
}
