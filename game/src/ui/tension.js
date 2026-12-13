// Fight HUD: tension bar with safe/tight/red zones, fish stamina, distance
// and the exact instruction for the moment. Numbers, not vibes.
import { INK, PAPER, VERMILION, GREEN, BRASS } from '../feel/palette.js';
import { FIGHT } from '../config.js';
import { panel } from './hud.js';
import { tensionZone } from '../systems/fight.js';

export function drawFightHud(ctx, state) {
  const f = state.fight;
  if (!f) return;
  panel(ctx, 440, 470, 826, 212, 0.94);
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = 'bold 24px Georgia';
  const title = f.catch.legendary
    ? `LEGENDARY — ${f.catch.name} (${f.catch.kg} kg)`
    : `${f.catch.name} — ${f.catch.kg} kg`;
  ctx.fillText(title, 462, 504);
  ctx.font = '14px Georgia';
  ctx.fillText(f.catch.legendary ? `Quirk: ${f.catch.legendary.quirk}` :
    `Fight ${f.catch.fight}/10 · worth about ${state.pendingValue}c at this hour's price`, 462, 528);
  // tension bar
  const bx = 462, by = 548, bw = 780, bh = 26;
  ctx.fillStyle = GREEN; ctx.fillRect(bx, by, bw * FIGHT.tensionSafe, bh);
  ctx.fillStyle = '#e08a3c'; ctx.fillRect(bx + bw * FIGHT.tensionSafe, by, bw * (FIGHT.tensionRed - FIGHT.tensionSafe), bh);
  ctx.fillStyle = VERMILION; ctx.fillRect(bx + bw * FIGHT.tensionRed, by, bw * (1 - FIGHT.tensionRed), bh);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh);
  const nx = bx + bw * Math.min(1, f.tension);
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.moveTo(nx, by - 8); ctx.lineTo(nx - 8, by - 22); ctx.lineTo(nx + 8, by - 22);
  ctx.closePath(); ctx.fill();
  ctx.font = 'bold 15px Georgia';
  ctx.fillStyle = f.tension >= FIGHT.tensionRed ? VERMILION : INK;
  ctx.fillText(`LINE TENSION ${Math.round(f.tension * 100)}% — ${tensionZone(f)}`, bx, by + 52);
  // stamina + distance
  const sy = by + 66;
  ctx.fillStyle = INK; ctx.font = 'bold 14px Georgia';
  ctx.fillText(`Fish stamina ${Math.max(0, Math.round(f.stamina))}/${Math.round(f.maxStamina)}`, bx, sy + 14);
  ctx.fillStyle = '#d8cfae'; ctx.fillRect(bx + 230, sy, 300, 16);
  ctx.fillStyle = BRASS;
  ctx.fillRect(bx + 230, sy, 300 * Math.max(0, f.stamina / f.maxStamina), 16);
  ctx.strokeStyle = INK; ctx.strokeRect(bx + 230, sy, 300, 16);
  ctx.fillStyle = INK;
  ctx.fillText(`Distance ${Math.max(0, Math.round(f.distance))} m ${f.running ? '· IT RUNS!' : '· it rests'}`, bx + 560, sy + 14);
  ctx.font = 'italic 14px Georgia';
  ctx.fillText('Hold mouse / SPACE to reel · release in the red or the line snaps at 100%', bx, sy + 42);
  ctx.fillStyle = PAPER;
}
