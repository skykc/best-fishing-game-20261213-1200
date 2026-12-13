// The printed score formula: value, weight, variety, records, minus escapes.
import { logTotals } from './logbook.js';
export function scoreParts(state) {
  const t = logTotals(state);
  const records = state.log.filter((e) => e.isRecord).length;
  const bellBonus = state.bellRung && t.unsold === 0 ? 500 : 0;
  const parts = {
    value: t.value, weight: Math.round(t.kg * 25), variety: t.species * 120,
    records: records * 150, orders: state.ordersDone.length * 200,
    bell: bellBonus, escapes: -state.escapes * 40,
  };
  parts.total = Object.values(parts).reduce((a, b) => a + b, 0);
  return parts;
}
export const SCORE_FORMULA =
  'SCORE = catch value + kg x25 + species x120 + records x150 + orders x200 + sold-before-bell 500 - escapes x40';
