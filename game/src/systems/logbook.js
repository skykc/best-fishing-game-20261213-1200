// The day logbook: every catch counted, weighed, valued and record-checked.
import { round2 } from '../core/mathx.js';
export function logCatch(state, fish) {
  const entry = { ...fish, n: state.log.length + 1, sold: false };
  const prev = state.records[fish.name] || 0;
  entry.isRecord = fish.kg > prev;
  if (entry.isRecord) state.records[fish.name] = fish.kg;
  state.log.push(entry);
  return entry;
}
export function logTotals(state) {
  const count = state.log.length;
  const kg = round2(state.log.reduce((a, e) => a + e.kg, 0));
  const value = state.log.reduce((a, e) => a + e.value, 0);
  const unsold = state.log.filter((e) => !e.sold);
  const unsoldValue = unsold.reduce((a, e) => a + e.value, 0);
  const species = new Set(state.log.map((e) => e.name)).size;
  const biggest = state.log.reduce((a, e) => (!a || e.kg > a.kg ? e : a), null);
  return { count, kg, value, unsold: unsold.length, unsoldValue, species, biggest };
}
export function speciesTable(state) {
  const byName = new Map();
  for (const e of state.log) {
    const row = byName.get(e.name) || { name: e.name, count: 0, kg: 0, value: 0, best: 0 };
    row.count += 1; row.kg = round2(row.kg + e.kg); row.value += e.value;
    row.best = Math.max(row.best, e.kg); byName.set(e.name, row);
  }
  return [...byName.values()].sort((a, b) => b.value - a.value);
}
