// Lantern Cove — the market bell rings once, so sell the day before it stops.
// Mara Venn fishes eight named spots, fights counted fish, logs and sells them.
import { newDay, resetCast } from './core/state.js';
import { makeRng } from './core/rng.js';
import { bindInput } from './core/input.js';
import { startLoop } from './core/loop.js';
import { storeSave } from './core/save.js';
import { startPower, tickPower, releaseCast } from './systems/cast.js';
import { tickWait, tickBite, hookQualityOf } from './systems/bite.js';
import { makeCatch } from './systems/catch-calc.js';
import { startFight, tickFight } from './systems/fight.js';
import { logCatch, logTotals } from './systems/logbook.js';
import { sellAll, buyRod, buyBait } from './systems/shop.js';
import { checkOrders } from './systems/orders-system.js';
import { advanceDay } from './systems/day-clock.js';
import { callCommentary } from './systems/commentary.js';
import { scoreParts } from './systems/score.js';
import { drawScene, W, H } from './ui/scene.js';
import { applyShot } from './shots/presets.js';
import { sfx } from './audio/tones.js';
import { SPOTS } from './data/spots.js';
import { BAITS } from './data/baits.js';
import { RODS } from './data/rods.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
const rng = makeRng(seed);
const state = newDay(seed);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
let shift = false;

function announce() { status.textContent = state.message; }

function landFish() {
  const entry = logCatch(state, state.fish);
  const t = logTotals(state);
  state.banner = entry.name.toUpperCase() + ' LANDED!';
  state.bannerT = 2.6; sfx.landed();
  const done = checkOrders(state);
  state.message = 'Landed #' + entry.n + ': ' + entry.name + ' ' + entry.kg.toFixed(2) +
    ' kg, ' + entry.cm + ' cm, worth ' + entry.value + 'c' +
    (entry.isRecord ? ' — NEW PERSONAL RECORD!' : '') +
    ' Logbook: ' + t.count + ' fish, ' + t.kg.toFixed(2) + ' kg, ' + t.value + 'c.' +
    (done.length ? ' Order filled: ' + done.map((o) => o.customer).join(', ') + '!' : '');
  callCommentary(state, rng);
  advanceDay(state, 9 + entry.kg, rng);
  storeSave(state);
  resetCast(state);
}

function loseFish(why) {
  state.escapes += 1; sfx.snapped();
  state.banner = why === 'snapped' ? 'LINE SNAPPED!' : 'IT GOT AWAY!';
  state.bannerT = 2.2;
  state.message = why === 'snapped'
    ? 'The ' + RODS[state.rod].lineKg + ' kg line snapped in the red zone. Release SPACE to give line next time.'
    : 'The fish ran past ' + RODS[state.rod].power + ' m and shook the hook.';
  callCommentary(state, rng);
  advanceDay(state, 7, rng);
  resetCast(state);
}

function pressSpace() {
  if (state.mode === 'aim') { startPower(state); state.message = 'Power rising — release SPACE in the green ring at 78%.'; }
  else if (state.mode === 'bite') {
    state.hookQuality = hookQualityOf(state);
    const fish = makeCatch(state, rng);
    sfx.hooked(); startFight(state, fish);
    state.message += ' Hook set at ' + state.hookQuality + '%.';
  } else if (state.mode === 'fight') state.reelHeld = true;
  else if (['log', 'shop', 'summary'].includes(state.mode)) state.mode = 'aim';
  announce();
}
function releaseSpace() {
  if (state.mode === 'power') {
    releaseCast(state, rng); sfx.cast();
    advanceDay(state, 4, rng); callCommentary(state, rng);
  } else if (state.mode === 'fight') state.reelHeld = false;
  announce();
}

function cycleOwned(list, owned, current) {
  const sorted = [...owned].sort((a, b) => a - b);
  const next = sorted.find((i) => i > current);
  return next === undefined ? sorted[0] : next;
}

function onKey(code, down) {
  if (code === 'ShiftLeft' || code === 'ShiftRight') { shift = down; return; }
  if (code === 'Space') { down ? pressSpace() : releaseSpace(); return; }
  if (!down) return;
  if (/^Digit[1-8]$/.test(code) && ['aim', 'log', 'shop'].includes(state.mode)) {
    state.spot = Number(code.slice(5)) - 1; state.mode = 'aim';
    advanceDay(state, 6, rng);
    state.message = 'Walked to ' + SPOTS[state.spot].name + ' — ' + SPOTS[state.spot].depth +
      ' m deep, mostly ' + SPOTS[state.spot].dominant + ' (' + SPOTS[state.spot].note + ').';
  } else if (code === 'KeyB') {
    if (shift) {
      const next = BAITS.findIndex((b, i) => !state.ownedBaits.includes(i));
      state.message = next < 0 ? 'Every bait owned.' : buyBait(state, next);
    } else {
      state.bait = cycleOwned(BAITS, state.ownedBaits, state.bait);
      state.message = 'Bait: ' + BAITS[state.bait].name + ' (+' + BAITS[state.bait].bonus + '% bite).';
    }
  } else if (code === 'KeyR') {
    if (shift) {
      const next = RODS.findIndex((r, i) => !state.ownedRods.includes(i));
      state.message = next < 0 ? 'Every rod owned.' : buyRod(state, next);
    } else {
      state.rod = cycleOwned(RODS, state.ownedRods, state.rod);
      state.message = 'Rod: ' + RODS[state.rod].name + ' (' + RODS[state.rod].power +
        ' m, line ' + RODS[state.rod].lineKg + ' kg).';
    }
  } else if (code === 'KeyL') state.mode = state.mode === 'log' ? 'aim' : 'log';
  else if (code === 'KeyT') state.mode = state.mode === 'shop' ? 'aim' : 'shop';
  else if (code === 'KeyS') { sellAll(state); sfx.coin(); storeSave(state); }
  else if (code === 'Enter') {
    state.mode = 'summary';
    state.bestScore = Math.max(state.bestScore, scoreParts(state).total);
    storeSave(state);
  }
  announce();
}

bindInput(canvas, {
  key: onKey,
  pointer: (x, y, down) => { down ? pressSpace() : releaseSpace(); },
});

function update(dt) {
  if (shot) return; // screenshot presets hold their decisive frame
  state.t += dt;
  if (state.bannerT > 0) state.bannerT -= dt;
  if (state.mode === 'power') tickPower(state, dt);
  else if (state.mode === 'wait') { tickWait(state, dt, rng); if (state.mode === 'bite') sfx.bite(); }
  else if (state.mode === 'bite') tickBite(state, dt);
  else if (state.mode === 'fight') {
    const result = tickFight(state, dt, rng);
    if (result === 'landed') landFish();
    else if (result === 'snapped' || result === 'escaped') loseFish(result);
  }
}

startLoop(update, () => drawScene(ctx, state));
announce();
