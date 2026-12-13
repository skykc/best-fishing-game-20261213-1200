// Screenshot presets: real game states at the day's decisive moments.
import { speciesByName } from '../data/species-index.js';
import { makeCatch } from '../systems/catch-calc.js';
import { logCatch } from '../systems/logbook.js';
import { makeRng } from '../core/rng.js';

function stockLogbook(state, names, startMinute) {
  const rng = makeRng(41);
  names.forEach((name, i) => {
    state.minutes = startMinute + i * 34;
    const fish = makeCatch(state, rng, speciesByName(name));
    logCatch(state, fish);
  });
}
const DAY_CATCH = ['Lantern Sprat', 'Pier Perch', 'Cove Sardine', 'Serein Trout',
  'Amber Snapper', 'Lantern Sprat', 'Sand Whiting', 'Coral Grouper',
  'Estuary Mullet', 'Dusk Mackerel', 'Pier Perch', 'Silver Trevally',
  'Rainbow Smelt', 'Moonlit Squid', 'Amber Snapper', 'Serein Trout',
  'Channel Cobia'];

export function applyShot(state, shot) {
  state.shot = shot;
  if (shot === 'cover') {
    // Golden hour, Deep Channel, a legendary on the line, tension in the red.
    state.spot = 3; state.weather = 4; state.current = 3;
    state.rod = 6; state.bait = 9;
    state.ownedRods = [0, 1, 2, 3, 4, 5, 6]; state.ownedBaits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    stockLogbook(state, DAY_CATCH, 330);
    state.minutes = 1032; state.coins = 1180; state.casts = 24; state.hooks = 19;
    state.escapes = 2; state.ordersDone = [0, 2, 4, 7];
    state.castDist = 41.6; state.accuracy = 94; state.hookQuality = 91;
    const rng = makeRng(99);
    state.fish = makeCatch(state, rng, speciesByName('Old Bell Tuna'));
    state.fish.kg = 13.84; state.fish.cm = 148; state.fish.value = 2910;
    state.mode = 'fight'; state.fishDist = 17.5; state.stamina = 23;
    state.tensionKg = 11.1; state.reelHeld = true; state.t = 2.05;
    state.message = 'OLD BELL TUNA at the surface! 23% stamina left — ease off or the 12.0 kg line snaps!';
    state.commentary = 'Tomas leans on the bell rope: the bell will have something to ring for.';
    state.banner = 'EPIC FISH ON THE LINE!'; state.bannerT = 3; // cover callout
  } else if (shot === 'cast') {
    // First light at the river mouth, bobber down, strike window open.
    state.spot = 2; state.weather = 2; state.current = 2;
    state.rod = 2; state.bait = 2; state.ownedRods = [0, 1, 2]; state.ownedBaits = [0, 1, 2];
    stockLogbook(state, DAY_CATCH.slice(0, 4), 318);
    state.minutes = 386; state.coins = 410; state.casts = 6; state.hooks = 4;
    state.castDist = 23.8; state.accuracy = 88;
    state.bobberX = 470 + 23.8 * 12.5; state.bobberY = 500;
    state.mode = 'bite'; state.biteWindowMs = 760; state.biteLeftMs = 512; state.t = 1.4;
    state.message = 'BITE at the Serein River Mouth! Strike with SPACE inside 760 ms!';
    state.commentary = 'Anka does not look up: a shadow just turned toward the bait.';
  } else if (shot === 'shop') {
    // Late afternoon logbook beside the stall: the day's worth, counted.
    state.spot = 0; state.weather = 1; state.current = 1;
    state.rod = 3; state.bait = 5;
    state.ownedRods = [0, 1, 2, 3]; state.ownedBaits = [0, 1, 2, 3, 4, 5];
    stockLogbook(state, DAY_CATCH.slice(0, 13), 330);
    state.log.slice(0, 6).forEach((e) => { e.sold = true; });
    state.soldCoins = state.log.slice(0, 6).reduce((a, e) => a + e.value, 0);
    state.minutes = 958; state.coins = 1640; state.casts = 19; state.hooks = 15;
    state.escapes = 1; state.ordersDone = [0, 4, 5];
    state.castDist = 31.2; state.accuracy = 91;
    state.mode = 'shop'; state.t = 0.8;
    state.message = 'Sell before the 18:00 bell for full price — then buy the Widow\'s Oak.';
    state.commentary = 'Bimo wipes his knife: that splash had a price tag on it.';
  } else if (shot === 'summary') {
    // After the bell: species table, rival board, record fish, final score.
    state.spot = 5; state.weather = 0; state.current = 0;
    state.rod = 6; state.bait = 9;
    state.ownedRods = [0, 1, 2, 3, 4, 5, 6]; state.ownedBaits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    stockLogbook(state, [...DAY_CATCH, 'Old Bell Tuna', 'Golden Eel', 'Velvet Ray'], 330);
    state.log.forEach((e) => { e.sold = true; });
    state.soldCoins = state.log.reduce((a, e) => a + e.value, 0);
    state.minutes = 1124; state.bellRung = true; state.coins = 3940;
    state.casts = 27; state.hooks = 21; state.escapes = 2;
    state.ordersDone = [0, 1, 2, 4, 5, 7, 8];
    state.castDist = 38.4; state.accuracy = 93;
    state.mode = 'summary'; state.t = 1.1;
    state.message = 'The bell rang once, and Mara sold the whole day before it stopped.';
    state.commentary = 'Grandmother Tide hums: the logbook page is filling itself.';
  }
  return state;
}
