// 12 legendary fish, each tied to a water, an hour window and a quirk the
// fight system enforces. Landing one is worth a flat bonus plus its price.
const L = (name, water, hour, kg, quirk, color) => ({ name, water, hour, kg, quirk, color });
export const LEGENDARY = [
  L('Mother of Tides', 'The Deep Ledger', 19, 31.5, 'runs twice as long', '#2e5d66'),
  L('The Brass Admiral', 'Customs Basin', 12, 18.2, 'never tires below half stamina', '#c9973f'),
  L('Widowmaker', 'Widow Rock', 6, 24.8, 'tension spikes on every run', '#5d6066'),
  L('Saint of the Lock', 'Canal Lock Nine', 17, 12.4, 'only bites on dough', '#d8cfae'),
  L('Ember King', 'Trout Stair', 8, 6.9, 'leaps clear of the water', '#b4653a'),
  L('The Night Auditor', 'Night Market Wharf', 20, 15.6, 'price doubles after dark', '#3c4a63'),
  L('Glass Cathedral', 'Kelp Cathedral', 10, 20.3, 'invisible until hooked', '#cfe8e4'),
  L('Old Ferry Ghost', 'Old Ferry Cut', 5, 17.7, 'fights harder near the pier', '#8fa8a3'),
  L('Mirror Sovereign', 'Mirror Lake', 7, 11.1, 'mirrors your reel rhythm', '#e6e2d2'),
  L('Chapel Bell', 'Sunken Chapel', 16, 21.9, 'rings the line like a bell', '#7d4a9e'),
  L('Foghorn', 'Foghorn Point', 6, 26.4, 'arrives with the fog bank', '#54606e'),
  L('First Entry', 'Lantern Pier', 18, 9.8, 'the ledger’s first fish, still unpaid', '#e8c476'),
];
export function legendaryAt(waterName, hour) {
  return LEGENDARY.find((f) => f.water === waterName && Math.abs(f.hour - hour) <= 1) || null;
}
