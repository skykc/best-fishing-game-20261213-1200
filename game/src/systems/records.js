// Personal records per species, shown beside every new catch.
import { SPECIES } from '../data/species-index.js';
export function recordRows(state) {
  return SPECIES.filter((s) => state.records[s.name])
    .map((s) => ({ name: s.name, kg: state.records[s.name], rarity: s.rarity }))
    .sort((a, b) => b.kg - a.kg);
}
export function recordCount(state) { return Object.keys(state.records).length; }
