// One market day of state for Mara Venn at Lantern Cove.
import { DAY_START } from './clock.js';
import { loadSave } from './save.js';
export function newDay(seed = 7) {
  const saved = loadSave();
  return {
    seed, mode: 'aim', minutes: DAY_START + 95, spot: 0, bait: 0, rod: 0,
    ownedRods: saved.ownedRods || [0], ownedBaits: saved.ownedBaits || [0],
    coins: 240, soldCoins: 0, casts: 0, hooks: 0, escapes: 0,
    power: 0, powerDir: 1, castDist: 0, accuracy: 0, bobberX: 0, bobberY: 0,
    biteIn: 0, biteWindowMs: 0, biteLeftMs: 0, hookQuality: 0,
    fish: null, fishDist: 0, stamina: 100, tensionKg: 0, reelHeld: false,
    log: [], records: saved.records || {}, bestScore: saved.bestScore || 0,
    weather: 1, current: 1, message: 'Space: start the cast. 1-8 spots, B bait, L log, T shop.',
    commentary: 'Tomas leans on the bell rope: the cove is counting along.',
    banner: '', bannerT: 0, splashT: 0, bellRung: false, ordersDone: [],
    rivalTotals: {}, t: 0, shot: '',
  };
}
export function resetCast(state) {
  state.mode = 'aim'; state.fish = null; state.power = 0;
  state.tensionKg = 0; state.stamina = 100; state.reelHeld = false;
}
