// Fish drawing: body, tail, fin, eye and pattern marks, sized by kg so a
// trophy reads bigger than a fry before any number is read.
import { INK, BRASS_LIGHT } from '../feel/palette.js';

export function fishSizePx(kg) { return 34 + Math.cbrt(kg) * 30; }
export function drawFish(ctx, x, y, c, angle = 0, flip = false) {
  const len = fishSizePx(c.kg);
  const hgt = len * 0.42;
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  if (flip) ctx.scale(-1, 1);
  const color = c.legendary ? c.legendary.color : c.species.color;
  // tail
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-len * 0.42, 0); ctx.lineTo(-len * 0.68, -hgt * 0.55);
  ctx.lineTo(-len * 0.62, 0); ctx.lineTo(-len * 0.68, hgt * 0.55);
  ctx.closePath(); ctx.fill();
  // body
  const g = ctx.createLinearGradient(0, -hgt / 2, 0, hgt / 2);
  g.addColorStop(0, color); g.addColorStop(0.72, color); g.addColorStop(1, '#cfd8c8');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, 0, len / 2, hgt / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(13,43,51,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  // pattern
  ctx.fillStyle = 'rgba(13,43,51,0.45)';
  if (c.pattern.name === 'Striped') {
    for (let i = -2; i <= 2; i++) ctx.fillRect(i * len * 0.14 - 3, -hgt * 0.42, 6, hgt * 0.84);
  } else if (c.pattern.name === 'Spotted' || c.pattern.name === 'Gilded') {
    ctx.fillStyle = c.pattern.name === 'Gilded' ? BRASS_LIGHT : 'rgba(13,43,51,0.5)';
    for (let i = 0; i < 9; i++) {
      const px = -len * 0.32 + (i % 3) * len * 0.26;
      const py = -hgt * 0.24 + Math.floor(i / 3) * hgt * 0.24;
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  // dorsal fin + gill + eye
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(-len * 0.1, -hgt * 0.44);
  ctx.lineTo(len * 0.08, -hgt * 0.78); ctx.lineTo(len * 0.24, -hgt * 0.4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(13,43,51,0.6)';
  ctx.beginPath(); ctx.arc(len * 0.22, 0, hgt * 0.36, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(len * 0.34, -hgt * 0.12, Math.max(3, len * 0.035), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(len * 0.355, -hgt * 0.16, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  return len;
}
export function drawShadowFish(ctx, x, y, kg, time) {
  // The unseen fish under the bobber: a moving shadow with intent.
  const len = fishSizePx(kg);
  ctx.save(); ctx.translate(x, y + Math.sin(time * 2.2) * 4);
  ctx.fillStyle = 'rgba(4,26,34,0.55)';
  ctx.beginPath(); ctx.ellipse(0, 0, len / 2, len * 0.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-len * 0.45, 0); ctx.lineTo(-len * 0.7, -len * 0.16);
  ctx.lineTo(-len * 0.7, len * 0.16); ctx.closePath(); ctx.fill();
  ctx.restore();
}
