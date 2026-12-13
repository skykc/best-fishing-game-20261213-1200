// Time passes with every cast; at 18:00 Tomas rings the market bell once.
import { BELL_AT, DAY_END } from '../core/clock.js';
import { WEATHER, CURRENTS } from '../data/weather.js';
export function advanceDay(state, minutes, rng) {
  state.minutes += minutes;
  if (rng() < 0.22) {
    state.weather = Math.floor(rng() * WEATHER.length);
    state.current = Math.floor(rng() * CURRENTS.length);
  }
  if (!state.bellRung && state.minutes >= BELL_AT) {
    state.bellRung = true; state.banner = 'THE MARKET BELL RINGS ONCE!';
    state.bannerT = 4;
    state.message = 'The bell rang! Unsold fish now fetch half price at Bimo\'s table.';
    return 'bell';
  }
  if (state.minutes >= DAY_END) { state.mode = 'summary'; return 'end'; }
  return '';
}
