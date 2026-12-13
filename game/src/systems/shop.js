// Anka's stall and Chef Bimo's buying table: sell the day, upgrade the gear.
import { BAITS } from '../data/baits.js';
import { RODS } from '../data/rods.js';
import { logTotals } from './logbook.js';
export function sellAll(state) {
  const t = logTotals(state);
  if (t.unsold === 0) { state.message = 'Nothing unsold — the logbook is already coin.'; return 0; }
  const bellMultiplier = state.bellRung ? 0.5 : 1;
  const paid = Math.round(t.unsoldValue * bellMultiplier);
  for (const e of state.log) e.sold = true;
  state.coins += paid; state.soldCoins += paid;
  state.message = 'Sold ' + t.unsold + ' fish for ' + paid + 'c' +
    (state.bellRung ? ' (half price — the bell already rang!)' : ' before the bell.');
  return paid;
}
export function buyRod(state, index) {
  const rod = RODS[index];
  if (state.ownedRods.includes(index)) { state.rod = index; return 'Equipped ' + rod.name; }
  if (state.coins < rod.price) return 'Need ' + rod.price + 'c for ' + rod.name;
  state.coins -= rod.price; state.ownedRods.push(index); state.rod = index;
  return 'Bought ' + rod.name + ' — cast ' + rod.power + ' m, line ' + rod.lineKg + ' kg.';
}
export function buyBait(state, index) {
  const bait = BAITS[index];
  if (state.ownedBaits.includes(index)) { state.bait = index; return 'Tied on ' + bait.name; }
  if (state.coins < bait.price) return 'Need ' + bait.price + 'c for ' + bait.name;
  state.coins -= bait.price; state.ownedBaits.push(index); state.bait = index;
  return 'Bought ' + bait.name + ' — bite +' + bait.bonus + '%.';
}
