// The full Lantern Cove species ledger, gathered from its six waters.
import { SHALLOW_SPECIES } from './species-shallows.js';
import { REEF_SPECIES } from './species-reef.js';
import { DEEP_SPECIES } from './species-deep.js';
import { RIVER_SPECIES } from './species-river.js';
import { NIGHT_SPECIES } from './species-night.js';
import { LEGEND_SPECIES } from './species-legend.js';
const shape = (habitat) => ([name, rarity, kg, perKg, colour, fight]) =>
  ({ name, rarity, kg, perKg, colour, fight, habitat });
export const SPECIES = [
  ...SHALLOW_SPECIES.map(shape('shallows')), ...REEF_SPECIES.map(shape('reef')),
  ...DEEP_SPECIES.map(shape('deep')), ...RIVER_SPECIES.map(shape('river')),
  ...NIGHT_SPECIES.map(shape('night')), ...LEGEND_SPECIES.map(shape('legend')),
];
export const RARITY_WEIGHT = { common: 46, uncommon: 30, rare: 15, epic: 6, legendary: 2 };
export function speciesByName(name) { return SPECIES.find((s) => s.name === name) || SPECIES[0]; }
