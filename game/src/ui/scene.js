// Composes one frame: sky, landmarks, sea, dock, Mara, line, fish and panels.
import { drawSky } from '../water/sky.js';
import { drawSea } from '../water/sea.js';
import { drawLandmarks } from '../water/landmarks.js';
import { drawDock } from '../water/dock.js';
import { drawBirds, drawFoamRing } from '../water/birds-foam.js';
import { drawAngler, drawRod, rodTipFor } from '../gear/angler.js';
import { drawLine, drawBobber, drawHook } from '../gear/line.js';
import { drawFish, fishSizePx } from '../fish/fish-draw.js';
import { drawSplash } from '../fish/splash.js';
import { drawHud } from './hud.js';
import { drawChainPanel } from './fight-panel.js';
import { drawLogPanel } from './log-panel.js';
import { drawShopPanel } from './shop-panel.js';
import { drawSummaryPanel } from './summary-panel.js';
import { drawMinimap } from './minimap.js';
import { drawOrderCard } from './order-card.js';
import { drawMessage } from './message.js';
import { drawFooter } from './footer.js';
import { clamp } from '../core/mathx.js';

export const W = 1280, H = 720, HORIZON = 430;

export function fishScreenPos(state) {
  const dist = clamp(state.fishDist, 2, 60);
  const x = 470 + dist * 12.5;
  const leap = state.mode === 'fight'
    ? Math.max(0, Math.sin(state.t * 2.3)) * 92 : 0;
  const y = 512 - leap + Math.sin(state.t * 5) * 5;
  return { x, y, leap };
}

export function drawScene(ctx, state) {
  drawSky(ctx, state, W, HORIZON);
  drawLandmarks(ctx, state, HORIZON);
  drawBirds(ctx, state);
  drawSea(ctx, state, W, H, HORIZON);
  // underwater silhouettes drifting through the cove
  for (let i = 0; i < 7; i++) {
    const x = ((i * 197 + state.t * (14 + i * 3)) % 1500) - 110;
    const y = 540 + (i % 3) * 44;
    ctx.globalAlpha = 0.32;
    drawFish(ctx, x, y, 62 + (i % 3) * 22, '#062a44', 0, 1);
    ctx.globalAlpha = 1;
  }
  drawDock(ctx, state);
  const grip = drawAngler(ctx, state);
  const tip = rodTipFor(state, grip);
  drawRod(ctx, grip, tip);

  if (state.mode === 'wait' || state.mode === 'bite') {
    drawLine(ctx, tip, { x: state.bobberX, y: state.bobberY }, state.mode === 'bite');
    drawFoamRing(ctx, state.bobberX, state.bobberY + 10,
      30 + Math.sin(state.t * 4) * 8, 0.7);
    drawBobber(ctx, state.bobberX, state.bobberY, state.t, state.mode === 'bite');
    if (state.mode === 'bite') drawSplash(ctx, state.bobberX, state.bobberY, 0.5, 1.1);
  }
  if ((state.mode === 'fight' || state.mode === 'landed') && state.fish) {
    const pos = fishScreenPos(state);
    const size = fishSizePx(state.fish.kg);
    drawFoamRing(ctx, pos.x, 528, size * 0.62, 0.85);
    drawSplash(ctx, pos.x, 522, 0.45 + Math.sin(state.t * 6) * 0.2,
      clamp(state.fish.kg / 5, 0.7, 2.2));
    drawFish(ctx, pos.x, pos.y, size, state.fish.colour,
      -0.5 + Math.sin(state.t * 7) * 0.22, -1);
    drawLine(ctx, tip, { x: pos.x - size * 0.42, y: pos.y - 8 }, true);
    drawHook(ctx, pos.x - size * 0.46, pos.y - 4);
  }
  if (state.mode === 'aim' || state.mode === 'power') {
    const target = { x: tip.x + 130, y: tip.y + 92 };
    drawLine(ctx, tip, target, false);
    drawHook(ctx, target.x, target.y);
  }

  drawHud(ctx, state, W);
  drawChainPanel(ctx, state);
  if (state.mode === 'log') drawLogPanel(ctx, state);
  else if (state.mode === 'shop') drawShopPanel(ctx, state);
  else if (state.mode === 'summary') drawSummaryPanel(ctx, state);
  else { drawMinimap(ctx, state); drawOrderCard(ctx, state); }
  drawMessage(ctx, state, W, H);
  drawFooter(ctx, W, H);
}
