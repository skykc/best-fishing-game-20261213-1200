// Dock orders checked against the logbook after every landed fish.
import { ORDERS } from '../data/orders.js';
export function orderProgress(state, order) {
  if (order.species === 'any legendary')
    return state.log.filter((e) => e.rarity === 'legendary').length;
  return state.log.filter((e) => e.name === order.species).length;
}
export function checkOrders(state) {
  const newly = [];
  ORDERS.forEach((order, i) => {
    if (!state.ordersDone.includes(i) && orderProgress(state, order) >= order.target) {
      state.ordersDone.push(i); state.coins += order.reward; newly.push(order);
    }
  });
  return newly;
}
export function nextOrder(state) {
  const i = ORDERS.findIndex((o, idx) => !state.ordersDone.includes(idx));
  return i < 0 ? null : { ...ORDERS[i], index: i, progress: orderProgress(state, ORDERS[i]) };
}
