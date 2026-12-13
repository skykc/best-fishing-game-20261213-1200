// Cove map strip: all eight named spots, Mara's position lit.
import { SPOTS } from '../data/spots.js';
import { panel, text } from './text.js';
export function drawMinimap(ctx, state) {
  panel(ctx, 880, 196, 388, 118, 'rgba(3,30,44,0.78)', '#48cae4');
  text(ctx, 'LANTERN COVE — 8 SPOTS (keys 1-8)', 896, 220, 15, '#ffd166');
  SPOTS.forEach((spot, i) => {
    const x = 896 + (i % 4) * 94, y = 238 + Math.floor(i / 4) * 38;
    ctx.fillStyle = i === state.spot ? '#ffd60a' : spot.hue;
    ctx.beginPath(); ctx.arc(x + 10, y, i === state.spot ? 11 : 8, 0, 7); ctx.fill();
    text(ctx, String(i + 1), x + 10, y + 5, 13, '#10222e', 'center', 900);
    const shortNames = ['Bell Dock', 'Reef Ledge', 'River Mouth', 'Deep Chan.',
      'Anka Jetty', 'Kelp Forest', 'Map Rocks', 'Tide Pool'];
    text(ctx, shortNames[i], x + 25, y + 5, 12, '#fff8e7');
  });
}
