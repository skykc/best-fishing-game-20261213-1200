// Whole-game state in one object so renderers stay pure readers.
import { WATERS } from '../data/waters.js';
import { BAITS, RODS } from '../data/gear.js';
import { makeClock, seasonOf } from './clock.js';
import { pricesForHour } from './market.js';
import { makeOrders } from './orders.js';
import { makeLogbook } from './logbook.js';

export function makeState(seed, rng) {
  const clock = makeClock();
  const state = {
    seed, clock, season: seasonOf(clock),
    water: WATERS[23], waterIndex: 23, band: 4,
    bait: BAITS[17], baitIndex: 17, rod: RODS[5], rodIndex: 5,
    coins: 640, phase: 'aim', // aim | cast | wait | bite | fight | landed | panel
    panel: null, // market | log | shop | season
    aim: { x: 880, y: 360, dist: 64, accuracy: 92 },
    bobber: { x: 880, y: 360, dip: 0 },
    waitTimer: 0, biteWindow: 0, pendingCatch: null, fight: null,
    banner: '', bannerTimer: 0, log: [], orders: makeOrders(rng, 3),
    book: makeLogbook(), ordersDone: 0, casts: 0, landed: 0, lost: 0,
    prices: null, shake: 0, particles: [], time: 0,
  };
  state.prices = pricesForHour(seed, clock.day, clock.hour, state.season.priceBoost || 1);
  return state;
}
export function refreshPrices(state) {
  state.season = seasonOf(state.clock);
  state.prices = pricesForHour(state.seed, state.clock.day, state.clock.hour,
    state.season.priceBoost || 1);
}
export function pushLog(state, text) {
  state.log.unshift(text);
  state.log = state.log.slice(0, 7);
}
export function showBanner(state, text) {
  state.banner = text; state.bannerTimer = 2.6;
}
