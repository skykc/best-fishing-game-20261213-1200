// The ledger itself: every landed fish becomes a priced line, records are
// kept per species, and the day score is printed as a formula, term by term.
import { SCORE } from '../config.js';
import { catchLengthCm } from './catchgen.js';

export function makeLogbook() {
  return { lines: [], records: {}, formsSeen: new Set(), legendaryLanded: [] };
}
export function recordCatch(book, c, coins, hourLabel) {
  const line = {
    name: c.name, species: c.species.name, kg: c.kg,
    cm: catchLengthCm(c), coins, hour: hourLabel,
    rarity: c.species.rarity, legendary: !!c.legendary,
  };
  book.lines.push(line);
  book.formsSeen.add(c.name);
  const prev = book.records[c.species.name];
  line.isRecord = !prev || c.kg > prev.kg;
  if (line.isRecord) book.records[c.species.name] = line;
  if (c.legendary) book.legendaryLanded.push(c.legendary.name);
  return line;
}
export function totals(book) {
  const kg = book.lines.reduce((a, l) => a + l.kg, 0);
  const coins = book.lines.reduce((a, l) => a + l.coins, 0);
  return { count: book.lines.length, kg: Math.round(kg * 10) / 10, coins };
}
export function scoreBreakdown(book, ordersDone) {
  const t = totals(book);
  const coinTerm = t.coins * SCORE.perCoin;
  const kgTerm = Math.round(t.kg * SCORE.perKg);
  const orderTerm = ordersDone * SCORE.orderBonus;
  const legendTerm = book.legendaryLanded.length * SCORE.legendaryBonus;
  return {
    coinTerm, kgTerm, orderTerm, legendTerm,
    total: coinTerm + kgTerm + orderTerm + legendTerm,
    formula: `SCORE ${coinTerm + kgTerm + orderTerm + legendTerm} = coins ${t.coins}×${SCORE.perCoin}` +
      ` + kg ${t.kg}×${SCORE.perKg} + orders ${ordersDone}×${SCORE.orderBonus}` +
      ` + legendary ${book.legendaryLanded.length}×${SCORE.legendaryBonus}`,
  };
}
export function bestLine(book) {
  return [...book.lines].sort((a, b) => b.coins - a.coins)[0] || null;
}
