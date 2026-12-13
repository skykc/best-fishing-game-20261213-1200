// Dock orders: 48 possible commissions (12 buyers x 4 shapes). Filling one
// pays the market price plus the buyer's multiplier and a flat bonus.
import { BUYERS, ORDER_TARGET_KG } from '../data/marketfolk.js';
import { SPECIES } from '../data/species.js';
import { SCORE } from '../config.js';

export function makeOrders(rng, count = 3) {
  const orders = [];
  const used = new Set();
  while (orders.length < count) {
    const buyer = rng.pick(BUYERS);
    if (used.has(buyer.name)) continue;
    used.add(buyer.name);
    const species = rng.pick(SPECIES.filter((s) => s.rarity >= 1));
    orders.push({
      buyer, species: species.name,
      targetKg: rng.pick(ORDER_TARGET_KG),
      filledKg: 0, done: false,
      bonus: SCORE.orderBonus + Math.round(buyer.pays * 400),
    });
  }
  return orders;
}
export function applyCatchToOrders(orders, catchInfo) {
  const filled = [];
  for (const order of orders) {
    if (order.done || order.species !== catchInfo.species.name) continue;
    order.filledKg = Math.round((order.filledKg + catchInfo.kg) * 10) / 10;
    if (order.filledKg >= order.targetKg) { order.done = true; filled.push(order); }
  }
  return filled;
}
export function orderLabel(order) {
  return `${order.buyer.name} (${order.buyer.trade}): ${order.targetKg} kg ${order.species} ` +
    `[${order.filledKg}/${order.targetKg}] +${order.bonus}c`;
}
