// The scale strip printed on every frame; every number counted from the data.
import { SPOTS } from '../data/spots.js';
import { SPECIES } from '../data/species-index.js';
import { BAITS } from '../data/baits.js';
import { RODS } from '../data/rods.js';
import { ORDERS } from '../data/orders.js';
import { RIVALS } from '../data/rivals.js';
import { WEATHER } from '../data/weather.js';
import { PHASES } from '../core/clock.js';
import { COMMENTARY_LINES } from '../systems/commentary.js';
import { text } from './text.js';
export const SCALE = {
  spots: SPOTS.length, species: SPECIES.length, baits: BAITS.length,
  rods: RODS.length, orders: ORDERS.length, rivals: RIVALS.length,
  weather: WEATHER.length, phases: PHASES.length,
  commentary: COMMENTARY_LINES.length,
};
export function drawFooter(ctx, W, H) {
  ctx.fillStyle = 'rgba(3,24,36,0.92)'; ctx.fillRect(0, H - 34, W, 34);
  ctx.fillStyle = '#ffd166'; ctx.fillRect(0, H - 36, W, 2);
  const line = SCALE.spots + ' named spots · ' + SCALE.species + ' species · ' +
    SCALE.baits + ' baits · ' + SCALE.rods + ' rods · ' + SCALE.orders +
    ' dock orders · ' + SCALE.rivals + ' rivals · ' + SCALE.weather +
    ' weathers · ' + SCALE.phases + ' day phases · ' + SCALE.commentary +
    ' commentary lines · one market bell';
  text(ctx, line, W / 2, H - 12, 16, '#ffe8c2', 'center', 800);
}
