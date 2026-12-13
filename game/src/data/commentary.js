// Harbour commentary: the pier crowd narrates casts, bites, runs and sales.
// Lines are picked by event so the logbook reads like a day, not a debug dump.
export const CAST_LINES = [
  'A clean arc over the harbour water.', 'The float lands with a soft ring.',
  'Someone on the pier nods at the distance.', 'The line settles, the ledger opens.',
  'Gulls scatter, then forgive you.', 'A cast the ferryman would sign for.',
  'The bait sinks through green light.', 'Ripples argue, then agree.',
  'The rod tip trembles with intent.', 'That one reached the deep band.',
  'The crowd pretends not to watch.', 'A cast priced before it lands.',
];
export const BITE_LINES = [
  'The float dips — something is reading the price tag.',
  'A knock, then a committed pull.', 'The line tightens like a signature.',
  'Bubbles rise where the bait went down.', 'The rod tip bows, politely at first.',
  'Whatever that is, it wants the bait and the story.',
  'A silver flash under the float.', 'The water bulges, interested.',
  'Tension sings a low note.', 'The pier goes quiet in the good way.',
];
export const FIGHT_LINES = [
  'It runs for the kelp — hold the angle!', 'The reel complains in brass.',
  'It shakes its head like a refused invoice.', 'Line peels, the crowd counts metres.',
  'It turns broadside and the rod bends double.', 'A leap! The whole pier gasps.',
  'It dives for the deep band and old debts.', 'The tension needle kisses the red.',
  'It rests, gathering one more run.', 'You gain line, hand over hand.',
  'The fish writes its name in the foam.', 'Nearly at the net — nobody breathe.',
];
export const LAND_LINES = [
  'In the net, and the ledger gets a new line.', 'Landed clean, weighed twice.',
  'The crowd applauds the arithmetic.', 'A fish worth writing home about.',
  'The scale settles, the buyer smiles.', 'Recorded, priced, and still flapping.',
  'That one pays for the week’s bait.', 'The logbook ink is barely dry.',
];
export const LOST_LINES = [
  'The line parts — the ledger keeps the story, not the fish.',
  'Gone, with a splash like a torn page.', 'The hook comes back empty and honest.',
  'It earned its freedom at full price.', 'A clean escape; the crowd respects it.',
];
export const MARKET_LINES = [
  'The bell rings and every price on the board changes.',
  'Bram the Broker chalks new numbers, smiling like weather.',
  'A rumour from the exchange moves three prices at once.',
  'The Night Auditor is buying early today.',
  'Smokehouse demand spikes; Marta Vane raises her hand.',
  'Chef Ilya wants something rare and pays like it.',
];
export function lineFor(rng, table) { return rng.pick(table); }
export const COMMENTARY_COUNT =
  CAST_LINES.length + BITE_LINES.length + FIGHT_LINES.length +
  LAND_LINES.length + LOST_LINES.length + MARKET_LINES.length;
