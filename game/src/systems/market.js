// The hourly market: every species price is re-rolled each in-game hour.
// This is the core decision — a cast is priced before it lands, so you fish
// the board first and the water second.
import { SPECIES } from '../data/species.js';
import { MARKET } from '../config.js';
import { makeRng, hashString } from './rng.js';

export function pricesForHour(seed, day, hour, seasonBoost = 1) {
  const rng = makeRng(hashString(`${seed}:${day}:${hour}`));
  const prices = new Map();
  for (const sp of SPECIES) {
    const drift = 1 + (rng.next() * 2 - 1) * MARKET.swing;
    const spike = rng.chance(0.07) ? rng.range(1.8, MARKET.ceiling) : 1;
    const mult = Math.max(MARKET.floor, Math.min(MARKET.ceiling, drift * spike));
    prices.set(sp.name, { mult, perKg: Math.round(sp.price * mult * seasonBoost) });
  }
  return prices;
}
export function hotSpecies(prices, limit = 5) {
  return [...prices.entries()]
    .map(([name, p]) => ({ name, ...p }))
    .sort((a, b) => b.mult - a.mult)
    .slice(0, limit);
}
export function priceOf(prices, species, kg, size, pattern) {
  const p = prices.get(species.name);
  const base = p ? p.perKg : species.price;
  return Math.max(1, Math.round(base * kg * size.priceMult * pattern.priceMult));
}
export function trendArrow(mult) {
  if (mult >= MARKET.hotThreshold) return '▲▲';
  if (mult >= 1.25) return '▲';
  if (mult <= 0.6) return '▼▼';
  if (mult <= 0.85) return '▼';
  return '·';
}
