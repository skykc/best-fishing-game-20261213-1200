// Builds the dock's full commentary book from its opener and core lines.
import { COMMENTARY_OPENERS } from '../data/commentary-openers.js';
import { COMMENTARY_CORES } from '../data/commentary-cores.js';
import { pick } from '../core/rng.js';
export const COMMENTARY_LINES = COMMENTARY_OPENERS.flatMap(
  (open) => COMMENTARY_CORES.map((core) => open + ' ' + core + '.'));
export function callCommentary(state, rng) {
  state.commentary = pick(rng, COMMENTARY_LINES);
  return state.commentary;
}
