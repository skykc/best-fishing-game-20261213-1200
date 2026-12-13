// TIDELEDGER — every cast is priced before it lands.
// Loop: read the hourly market board, pick a ground (24 waters x 5 depth
// bands = 120), bait and rod, cast, set the hook on the bite, then fight
// stamina against line tension. Landed fish become priced ledger lines;
// dock orders and legendary fish pay bonuses on top.
import { VIEW, CAST, DAY } from './config.js';
import { makeRng } from './systems/rng.js';
import { makeState, refreshPrices, pushLog, showBanner } from './systems/state.js';
import { advance, nextDay, timeLabel, lightLevel } from './systems/clock.js';
import { rollCatch } from './systems/catchgen.js';
import { priceOf, hotSpecies } from './systems/market.js';
import { makeFight, stepFight } from './systems/fight.js';
import { recordCatch } from './systems/logbook.js';
import { applyCatchToOrders, makeOrders } from './systems/orders.js';
import { WATERS } from './data/waters.js';
import { BAITS, RODS } from './data/gear.js';
import { CAST_LINES, BITE_LINES, FIGHT_LINES, LAND_LINES, LOST_LINES, MARKET_LINES, lineFor } from './data/commentary.js';
import { drawSky } from './world/sky.js';
import { drawWater } from './world/water.js';
import { drawPier } from './world/pier.js';
import { drawFish, drawShadowFish } from './world/fishdraw.js';
import { drawLine, drawBobber, drawAim } from './world/line.js';
import { drawHud, drawBanner, drawLog } from './ui/hud.js';
import { drawFightHud } from './ui/tension.js';
import { drawPanel } from './ui/panels.js';
import { drawGrounds } from './ui/grounds.js';
import { drawBoat } from './world/boat.js';
import { loreFor } from './data/lore/index.js';
import { splash, coinBurst, stepParticles, drawParticles } from './feel/particles.js';
import { ensureAudio, sfx } from './feel/audio.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1407);
const rng = makeRng(seed);
const state = makeState(seed, rng);
state.fishPos = { x: 900, y: 380 };
state.pendingValue = 0;
const canvas = document.getElementById('sea');
const ctx = canvas.getContext('2d');
let mouseDown = false;
let fightLineTimer = 0;

function seedDayBook(entries) {
  // A lived-in ledger for staged frames: real catches through the real
  // generator and pricing, so every printed number is honest.
  for (let i = 0; i < entries; i++) {
    const c = rollCatch(state, rng);
    const coins = priceOf(state.prices, c.species, c.kg, c.size, c.pattern);
    recordCatch(state.book, c, coins, `${5 + Math.floor(i / 2)}:${i % 2 ? '40' : '10'}`);
    state.landed += 1; state.casts += 1;
  }
  state.casts += 3; state.lost = 2;
}
function stageShot(name) {
  if (name === 'cover') {
    seedDayBook(11);
    state.clock.hour = 19; state.clock.minute = 5; refreshPrices(state);
    const c = rollCatch(state, rng);
    c.legendary = { name: 'Mother of Tides', water: 'The Deep Ledger', hour: 19, kg: 31.5, quirk: 'runs twice as long', color: '#2e5d66' };
    c.name = 'Mother of Tides'; c.kg = 31.5; c.fight = 10;
    state.pendingCatch = c;
    state.pendingValue = priceOf(state.prices, c.species, c.kg, c.size, c.pattern);
    state.fight = makeFight(c, state.rod, 38);
    state.fight.tension = 0.91; state.fight.running = true; state.fight.leaping = 0.6;
    state.fight.stamina = state.fight.maxStamina * 0.34;
    state.fishPos = { x: 848, y: 344 };
    state.phase = 'fight';
    showBanner(state, 'LEGENDARY HOOKED — MOTHER OF TIDES');
    pushLog(state, '19:05 The Deep Ledger gives up its first line.');
    pushLog(state, lineFor(rng, FIGHT_LINES));
    splash(state, 930, 372, 40);
  } else if (name === 'market') {
    seedDayBook(6);
    state.water = WATERS[13]; state.waterIndex = 13; state.band = 2;
    state.bait = BAITS[10]; state.baitIndex = 10;
    state.phase = 'aim'; state.panel = 'market';
    pushLog(state, lineFor(rng, MARKET_LINES));
  } else if (name === 'ledger') {
    seedDayBook(13);
    state.orders[0].filledKg = state.orders[0].targetKg; state.orders[0].done = true;
    state.ordersDone = 1;
    state.panel = 'log'; state.phase = 'aim';
    pushLog(state, lineFor(rng, LAND_LINES));
  } else if (name === 'season') {
    seedDayBook(9);
    state.book.legendaryLanded.push('First Entry');
    state.panel = 'season'; state.phase = 'aim';
    state.clock.hour = 18; state.clock.minute = 30; refreshPrices(state);
    pushLog(state, 'First Entry landed at Lantern Pier — the ledger’s first fish, paid at last.');
  }
}
const shot = params.get('shot');
if (shot) stageShot(shot);
else {
  pushLog(state, 'Maren opens the Tide Ledger. Prices re-roll every hour.');
  const hot = hotSpecies(state.prices, 1)[0];
  pushLog(state, `Hot now: ${hot.name} at ${hot.perKg}c/kg (×${hot.mult.toFixed(1)}).`);
}

function castNow() {
  if (state.phase !== 'aim' || state.panel) return;
  ensureAudio(); sfx.cast();
  state.casts += 1;
  state.bobber = { x: state.aim.x, y: state.aim.y, dip: 0 };
  state.phase = 'wait';
  state.waitTimer = rng.range(1.2, 3.4) * (1 - Math.min(0.5, state.bait.bonus / 90));
  splash(state, state.bobber.x, state.bobber.y, 14);
  pushLog(state, `${timeLabel(state.clock)} Cast ${state.aim.dist} m into ${state.water.name}. ${lineFor(rng, CAST_LINES)}`);
  const events = advance(state.clock, DAY.minutesPerCast, rng);
  if (events.includes('market')) {
    refreshPrices(state); sfx.bell();
    showBanner(state, `MARKET BELL — ${timeLabel(state.clock)} PRICES`);
    pushLog(state, lineFor(rng, MARKET_LINES));
  }
  if (events.includes('dayEnd')) sellDay();
}
function hookNow() {
  if (state.phase !== 'bite') return;
  const c = state.pendingCatch;
  state.pendingValue = priceOf(state.prices, c.species, c.kg, c.size, c.pattern);
  state.fight = makeFight(c, state.rod, state.aim.dist);
  state.fishPos = { x: state.bobber.x, y: state.bobber.y + 26 };
  state.phase = 'fight';
  showBanner(state, c.legendary ? `LEGENDARY — ${c.name.toUpperCase()}` : `HOOKED — ${c.name}`);
  pushLog(state, lineFor(rng, BITE_LINES));
  splash(state, state.bobber.x, state.bobber.y, 30);
  sfx.splash();
}
function resolveFight() {
  const f = state.fight;
  if (f.outcome === 'landed') {
    const coins = state.pendingValue + (f.catch.legendary ? 5000 : 0);
    const line = recordCatch(state.book, f.catch, coins, timeLabel(state.clock));
    state.coins += coins; state.landed += 1;
    const filled = applyCatchToOrders(state.orders, f.catch);
    for (const order of filled) {
      state.coins += order.bonus; state.ordersDone += 1;
      showBanner(state, `ORDER PAID — ${order.buyer.name} +${order.bonus}c`);
    }
    if (!filled.length) showBanner(state, `LANDED — ${line.name} · ${line.kg} kg · ${coins}c${line.isRecord ? ' ★ RECORD' : ''}`);
    pushLog(state, `${timeLabel(state.clock)} ${line.name}, ${line.kg} kg, ${line.cm} cm — ${coins}c. ${lineFor(rng, LAND_LINES)}`);
    coinBurst(state, 430, 420); splash(state, state.fishPos.x, state.fishPos.y, 34);
    sfx.land(); sfx.coin();
  } else {
    state.lost += 1;
    showBanner(state, 'LINE SNAPPED — THE LEDGER KEEPS THE STORY');
    pushLog(state, lineFor(rng, LOST_LINES));
    sfx.snap(); state.shake = 0.35;
  }
  state.fight = null; state.pendingCatch = null; state.phase = 'aim';
}
function sellDay() {
  showBanner(state, 'DAY SOLD — THE PAGE TURNS');
  pushLog(state, `Day sold. Purse ${state.coins}c. New orders chalked.`);
  state.orders = makeOrders(rng, 3);
  nextDay(state.clock); refreshPrices(state);
  state.phase = 'aim'; state.fight = null;
}
function step(dt) {
  state.time += dt;
  state.bannerTimer = Math.max(0, state.bannerTimer - dt);
  state.shake = Math.max(0, state.shake - dt);
  stepParticles(state, dt);
  if (state.phase === 'wait') {
    state.waitTimer -= dt;
    state.bobber.dip = Math.max(0, Math.sin(state.time * 3) * 0.25);
    if (state.waitTimer <= 0) {
      state.pendingCatch = rollCatch(state, rng);
      state.phase = 'bite'; state.biteWindow = 1.15; state.bobber.dip = 1;
      sfx.bite(); splash(state, state.bobber.x, state.bobber.y, 18);
    }
  } else if (state.phase === 'bite') {
    state.biteWindow -= dt;
    if (state.biteWindow <= 0) {
      state.phase = 'aim'; state.pendingCatch = null;
      pushLog(state, 'Too slow — it read the price and left.');
    }
  } else if (state.phase === 'fight' && state.fight) {
    const reeling = mouseDown || keys.has(' ');
    stepFight(state.fight, reeling, dt, rng);
    if (reeling && rng.chance(0.3)) sfx.reel();
    const f = state.fight;
    const t = 1 - Math.max(0, f.distance) / (f.startDistance * 1.1);
    state.fishPos.x = 460 + t * 520 + Math.sin(state.time * 1.7) * 26;
    state.fishPos.y = 470 - t * 90 + (f.leaping > 0 ? -64 * Math.sin((0.7 - f.leaping) / 0.7 * Math.PI) : Math.sin(state.time * 2.6) * 10);
    if (f.leaping > 0.55) splash(state, state.fishPos.x, 392, 10);
    fightLineTimer -= dt;
    if (fightLineTimer <= 0) { pushLog(state, lineFor(rng, FIGHT_LINES)); fightLineTimer = 4.5; }
    if (f.outcome) resolveFight();
  }
}
function draw() {
  ctx.save();
  if (state.shake > 0) ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8);
  const light = lightLevel(state.clock);
  drawSky(ctx, state, light);
  drawWater(ctx, state, light);
  if ((state.phase === 'wait' || state.phase === 'bite') && state.pendingCatch) {
    drawShadowFish(ctx, state.bobber.x - 30, state.bobber.y + 30, state.pendingCatch.kg, state.time);
  }
  drawBoat(ctx, state);
  drawPier(ctx, state);
  drawAim(ctx, state);
  drawLine(ctx, state);
  drawBobber(ctx, state);
  if (state.fight) {
    const f = state.fight;
    const angle = f.leaping > 0 ? -0.5 : Math.sin(state.time * 3) * 0.12;
    drawFish(ctx, state.fishPos.x, state.fishPos.y, f.catch, angle, true);
  }
  drawParticles(ctx, state);
  drawHud(ctx, state);
  drawGrounds(ctx, state);
  if (state.fight) drawFightHud(ctx, state); else drawLog(ctx, state);
  drawBanner(ctx, state);
  drawPanel(ctx, state);
  ctx.restore();
}
const keys = new Set();
canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (VIEW.w / r.width);
  const y = (e.clientY - r.top) * (VIEW.h / r.height);
  state.aim.x = Math.max(470, Math.min(1230, x));
  state.aim.y = Math.max(330, Math.min(640, y));
  state.aim.dist = Math.round(CAST.minDist + (state.aim.x - 470) / 760 * (CAST.maxDist - CAST.minDist));
  state.aim.accuracy = Math.round(98 - Math.abs(state.aim.y - (340 + state.band * 72)) / 6);
  state.aim.accuracy = Math.max(41, Math.min(99, state.aim.accuracy));
});
canvas.addEventListener('mousedown', () => {
  ensureAudio(); mouseDown = true;
  if (state.phase === 'aim') castNow();
  else if (state.phase === 'bite') hookNow();
});
window.addEventListener('mouseup', () => { mouseDown = false; });
window.addEventListener('keydown', (e) => {
  keys.add(e.key);
  const k = e.key.toLowerCase();
  if (k >= '1' && k <= '6') {
    state.waterIndex = (Number(k) - 1) * 4 + (state.waterIndex % 4);
    state.water = WATERS[state.waterIndex % WATERS.length];
    state.band = state.water.hot[0];
    pushLog(state, `Moved to ${state.water.name} (${state.water.region}).`);
    pushLog(state, loreFor(state.water.name).tip);
  } else if (k === 'q' || k === 'e') {
    state.band = Math.max(0, Math.min(4, state.band + (k === 'e' ? 1 : -1)));
  } else if (k === 'b') {
    state.baitIndex = (state.baitIndex + 1) % BAITS.length;
    state.bait = BAITS[state.baitIndex];
    pushLog(state, `Bait: ${state.bait.name} (${state.bait.family}, +${state.bait.bonus}% match).`);
  } else if (k === 'r') {
    const next = RODS[state.rodIndex + 1];
    if (next && state.coins >= next.cost) {
      state.coins -= next.cost; state.rodIndex += 1; state.rod = next;
      showBanner(state, `NEW ROD — ${next.name.toUpperCase()}`);
    } else if (next) pushLog(state, `${next.name} costs ${next.cost}c — purse ${state.coins}c.`);
  } else if (k === 'm') state.panel = state.panel === 'market' ? null : 'market';
  else if (k === 'l') state.panel = state.panel === 'log' ? null : 'log';
  else if (k === 's') state.panel = state.panel === 'shop' ? null : 'shop';
  else if (k === 't') state.panel = state.panel === 'season' ? null : 'season';
  else if (k === 'enter') sellDay();
  else if (k === ' ' && state.phase === 'bite') hookNow();
  else if (k === ' ' && state.phase === 'aim') castNow();
});
window.addEventListener('keyup', (e) => keys.delete(e.key));

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) step(dt); else { state.time += dt; stepParticles(state, dt); }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__shotReady = true;
window.__tideledger = state;
