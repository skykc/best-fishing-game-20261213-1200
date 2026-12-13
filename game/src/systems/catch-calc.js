// What is on the line: species roll, weight, length and coin value, all counted.
import { SPECIES, RARITY_WEIGHT } from '../data/species-index.js';
import { SPOTS } from '../data/spots.js';
import { round1, round2 } from '../core/mathx.js';
import { between } from '../core/rng.js';
export function rollSpecies(state, rng) {
  const spot = SPOTS[state.spot];
  const pool = SPECIES.map((s) => {
    let w = RARITY_WEIGHT[s.rarity] || 10;
    if (s.name === spot.dominant) w *= 4;
    if (state.castDist > 34 && (s.habitat === 'deep' || s.habitat === 'legend')) w *= 2.4;
    if (state.minutes > 1080 && s.habitat === 'night') w *= 3;
    if (state.accuracy > 88 && s.rarity !== 'common') w *= 1.7;
    return [s, w];
  });
  let total = pool.reduce((a, [, w]) => a + w, 0), roll = rng() * total;
  for (const [s, w] of pool) { roll -= w; if (roll <= 0) return s; }
  return pool[0][0];
}
export function makeCatch(state, rng, forced) {
  const s = forced || rollSpecies(state, rng);
  const kg = round2(s.kg * between(rng, 0.62, 1.85));
  const cm = Math.round(14 + Math.cbrt(kg) * 26 + rng() * 6);
  const rarityBonus = { common: 1, uncommon: 1.15, rare: 1.35, epic: 1.6, legendary: 2.2 }[s.rarity];
  const value = Math.round(kg * s.perKg * rarityBonus);
  return { name: s.name, rarity: s.rarity, kg, cm, value, colour: s.colour,
    fight: s.fight, habitat: s.habitat, spot: SPOTS[state.spot].name,
    atMinute: Math.round(state.minutes) };
}
export { round1 };
