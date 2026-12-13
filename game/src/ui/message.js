// Bottom message, dock commentary and the big centre banner.
import { panel, shadowText, text } from './text.js';
import { HELP_KEYS } from '../core/input.js';
export function drawMessage(ctx, state, W, H) {
  panel(ctx, 12, H - 118, 1256, 76, 'rgba(3,30,44,0.84)', '#e07a5f');
  text(ctx, state.message, 28, H - 84, 20, '#ffffff');
  text(ctx, state.commentary, 28, H - 58, 16, '#ffd6a5');
  text(ctx, HELP_KEYS, W - 24, H - 58, 13.5, '#a8dadc', 'right');
  if (state.bannerT > 0 && state.banner)
    shadowText(ctx, state.banner, 665, 242, 40, '#ffd60a', 'center');
}
