// The current dock order card, pinned beside the minimap.
import { nextOrder } from '../systems/orders-system.js';
import { panel, text } from './text.js';
export function drawOrderCard(ctx, state) {
  const order = nextOrder(state);
  panel(ctx, 880, 326, 388, 86, 'rgba(40,24,8,0.85)', '#e07a5f');
  text(ctx, 'DOCK ORDER ' + (state.ordersDone.length + 1) + ' OF 12', 896, 350, 15, '#ffd166');
  if (order) {
    text(ctx, order.customer + ' wants ' + order.target + 'x ' + order.species, 896, 374, 16, '#fff8e7');
    text(ctx, 'progress ' + order.progress + '/' + order.target + ' · reward ' +
      order.reward + 'c · done ' + state.ordersDone.length, 896, 396, 15, '#a7f3d0');
  } else text(ctx, 'Every order filled. Grandmother Tide approves.', 896, 378, 16, '#a7f3d0');
}
