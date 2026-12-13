// Top HUD: title rule, clock, bell countdown, coins, gear and the score.
import { clockOf, coins, kg } from '../core/format.js';
import { phaseAt, minutesToBell } from '../core/clock.js';
import { SPOTS } from '../data/spots.js';
import { BAITS } from '../data/baits.js';
import { RODS } from '../data/rods.js';
import { WEATHER, CURRENTS } from '../data/weather.js';
import { logTotals } from '../systems/logbook.js';
import { scoreParts, SCORE_FORMULA } from '../systems/score.js';
import { biteRateText } from '../systems/bite-rate.js';
import { maraRank } from '../systems/rival-board.js';
import { panel, text, shadowText } from './text.js';
export function drawHud(ctx, state, W) {
  panel(ctx, 12, 10, 1256, 86, 'rgba(3,30,44,0.86)');
  shadowText(ctx, 'LANTERN COVE', 26, 44, 34, '#ffd166');
  text(ctx, 'The market bell rings once — sell the day before it stops.', 28, 70, 17, '#ffe8c2');
  const t = logTotals(state), s = scoreParts(state);
  text(ctx, clockOf(state.minutes) + '  ' + phaseAt(state.minutes).name, 470, 40, 24, '#ffffff');
  const toBell = minutesToBell(state.minutes);
  text(ctx, state.bellRung ? 'BELL RUNG — half price!' :
    'Bell in ' + Math.floor(toBell / 60) + 'h ' + (toBell % 60) + 'm',
    470, 68, 18, state.bellRung ? '#ff5964' : '#ffd166');
  text(ctx, 'SCORE ' + s.total.toLocaleString('en-US'), 700, 42, 30, '#ffd60a');
  text(ctx, 'dock rank #' + maraRank(state) + ' of 9 · coins ' + coins(state.coins), 700, 70, 17, '#ffe8c2');
  text(ctx, 'LOGBOOK ' + t.count + ' fish · ' + kg(t.kg) + ' · ' + coins(t.value),
    928, 40, 18, '#a7f3d0');
  text(ctx, t.unsold + ' unsold worth ' + coins(t.unsoldValue) + ' · casts ' +
    state.casts + ' · hooked ' + state.hooks, 928, 68, 15, '#cfeef5');
  // second strip: spot, gear, weather, bite maths, formula
  panel(ctx, 12, 102, 1256, 58, 'rgba(3,30,44,0.72)', '#2a9d8f');
  const spot = SPOTS[state.spot];
  text(ctx, 'SPOT ' + (state.spot + 1) + '/8 ' + spot.name + ' · ' + spot.depth +
    ' m deep · mostly ' + spot.dominant, 26, 126, 17, '#ffffff');
  text(ctx, 'ROD ' + RODS[state.rod].name + ' (' + RODS[state.rod].power + ' m, line ' +
    RODS[state.rod].lineKg + ' kg) · BAIT ' + BAITS[state.bait].name +
    ' (+' + BAITS[state.bait].bonus + '%)', 26, 150, 16, '#ffe8c2');
  text(ctx, WEATHER[state.weather].name + ' · ' + CURRENTS[state.current] +
    ' · wind ' + WEATHER[state.weather].wind + ' kn', 760, 126, 17, '#a8dadc');
  text(ctx, biteRateText(state), 760, 150, 15, '#ffd166');
  ctx.fillStyle = 'rgba(3,30,44,0.78)'; ctx.fillRect(196, 164, 888, 24);
  text(ctx, SCORE_FORMULA, W / 2, 181, 14.5, '#ffe8c2', 'center', 700);
}
