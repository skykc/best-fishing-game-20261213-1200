// Catch generation: which fish takes the bait depends on ground depth band,
// bait family, weather, clarity and the hour's hot prices (hot fish are
// chased by everyone, so they bite warier — the market fights back).
import { SPECIES, SIZE_CLASSES, PATTERNS, formName } from '../data/species.js';
import { baitBonus } from '../data/gear.js';
import { legendaryAt } from '../data/legendary.js';

export function biteChance(state, species) {
  const bandFit = 1 - Math.abs(species.band - state.band) * 0.28;
  if (bandFit <= 0) return 0;
  const rarityWeight = [100, 55, 26, 11, 3][species.rarity];
  const bait = 1 + baitBonus(state.bait, species) / 60;
  const clarity = 0.7 + state.water.clarity / 160;
  const weather = 1 + state.clock.weather.bite / 120;
  const hot = state.prices.get(species.name);
  const wary = hot && hot.mult > 1.8 ? 0.72 : 1;
  return rarityWeight * bandFit * bait * clarity * weather * wary;
}
export function rollCatch(state, rng) {
  const legend = legendaryAt(state.water.name, state.clock.hour);
  if (legend && rng.chance(0.16)) {
    return {
      species: SPECIES[SPECIES.length - 1], legendary: legend,
      size: SIZE_CLASSES[3], pattern: PATTERNS[3],
      kg: Math.round(legend.kg * rng.range(0.9, 1.15) * 10) / 10,
      name: legend.name, fight: 10,
    };
  }
  const pairs = SPECIES.map((sp) => [sp, biteChance(state, sp)]).filter(([, w]) => w > 0);
  const species = rng.weighted(pairs);
  const size = rng.weighted([[SIZE_CLASSES[0], 30], [SIZE_CLASSES[1], 45],
    [SIZE_CLASSES[2], 19], [SIZE_CLASSES[3], 6]]);
  const pattern = rng.weighted([[PATTERNS[0], 58], [PATTERNS[1], 24],
    [PATTERNS[2], 13], [PATTERNS[3], 5]]);
  const seasonWeight = state.season.weightBoost || 1;
  const kg = Math.max(0.1, Math.round(
    species.kg * size.mult * rng.range(0.75, 1.3) * seasonWeight * 10) / 10);
  return {
    species, size, pattern, kg, legendary: null,
    name: formName(species, size, pattern), fight: species.fight,
  };
}
export function catchLengthCm(c) {
  return Math.round(18 + Math.cbrt(c.kg) * 26 + c.species.rarity * 3);
}
