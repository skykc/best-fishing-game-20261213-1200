// 12 buyers who post dock orders, 8 weathers, 4 seasons. Orders pay a flat
// bonus on top of market price, which is why the price board matters.
const P = (name, trade, pays) => ({ name, trade, pays });
export const BUYERS = [
  P('Marta Vane', 'smokehouse', 1.15), P('Old Tomas', 'ferry canteen', 1.0),
  P('Chef Ilya', 'harbour restaurant', 1.35), P('Widow Senn', 'market stall', 1.05),
  P('Captain Rho', 'night ferry', 1.2), P('Sister Anselm', 'chapel kitchen', 0.95),
  P('Bram the Broker', 'fish exchange', 1.45), P('Lio the Lanternman', 'pier lamps', 1.1),
  P('Madame Quill', 'ledger office', 1.3), P('Fen the Ferryman', 'river crossing', 1.0),
  P('Auntie Marrow', 'soup cart', 1.08), P('The Night Auditor', 'after-dark market', 1.6),
];
export const WEATHERS = [
  { name: 'Glass Calm', bite: 5, note: 'surface fish rise' },
  { name: 'Harbour Breeze', bite: 10, note: 'steady drift' },
  { name: 'Rain Rings', bite: 18, note: 'worms wash in' },
  { name: 'Fog Bank', bite: 14, note: 'legendaries stir' },
  { name: 'Storm Edge', bite: 24, note: 'big fish feed, lines suffer' },
  { name: 'Golden Hour', bite: 16, note: 'prices and fish both glow' },
  { name: 'Cold Snap', bite: -8, note: 'deep bands only' },
  { name: 'Tide Turn', bite: 20, note: 'the race runs backwards' },
];
export const SEASONS = [
  { name: 'Spring Ledger', note: 'fry run thick', fryBoost: 2 },
  { name: 'Summer Market', note: 'prices run hot', priceBoost: 1.2 },
  { name: 'Autumn Harvest', note: 'trophy weights', weightBoost: 1.25 },
  { name: 'Winter Audit', note: 'few fish, all valuable', priceBoost: 1.45 },
];
export const ORDER_TARGET_KG = [2, 3.5, 5, 7, 10, 14, 20, 28];
