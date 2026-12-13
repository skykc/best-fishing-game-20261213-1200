// The rival board Gede keeps: eight named anglers, totals that climb all day.
import { RIVALS } from '../data/rivals.js';
import { logTotals } from './logbook.js';
export function rivalRows(state) {
  const hours = Math.max(0, (state.minutes - 300) / 60);
  const rows = RIVALS.map((r) => ({
    name: r.name, value: Math.round(hours * 121 * r.skill),
    fish: Math.max(0, Math.round(hours * 1.6 * r.skill)),
  }));
  const mine = logTotals(state);
  rows.push({ name: 'Mara Venn (you)', value: mine.value, fish: mine.count, you: true });
  return rows.sort((a, b) => b.value - a.value);
}
export function maraRank(state) {
  return rivalRows(state).findIndex((r) => r.you) + 1;
}
