// 24 named waters x 5 depth bands = 120 fishing grounds. Each water favours
// two depth bands and carries a clarity and current rating the HUD prints.
const W = (name, region, clarity, current, hot) => ({ name, region, clarity, current, hot });
export const WATERS = [
  W('Saltmarsh Steps', 'Estuary', 62, 3, [0, 1]),
  W('Old Ferry Cut', 'Estuary', 55, 5, [1, 2]),
  W('Gullwing Harbour', 'Harbour', 48, 2, [0, 2]),
  W('Customs Basin', 'Harbour', 40, 1, [2, 3]),
  W('Lantern Pier', 'Harbour', 52, 2, [0, 1]),
  W('Breakwater Teeth', 'Open Coast', 70, 6, [1, 3]),
  W('Widow Rock', 'Open Coast', 66, 7, [2, 4]),
  W('Amber Shallows', 'Open Coast', 84, 3, [0, 1]),
  W('Kelp Cathedral', 'Open Coast', 58, 4, [2, 3]),
  W('Millpond Reach', 'River', 74, 2, [1, 2]),
  W('Weirpool Dark', 'River', 60, 8, [2, 3]),
  W('Alder Bend', 'River', 78, 3, [0, 2]),
  W('Trout Stair', 'River', 88, 6, [1, 1]),
  W('Canal Lock Nine', 'Canal', 44, 1, [2, 2]),
  W('Brickworks Cut', 'Canal', 38, 1, [3, 4]),
  W('Willow Basin', 'Lake', 72, 1, [1, 2]),
  W('Mirror Lake', 'Lake', 92, 0, [0, 2]),
  W('Peat Bog Pool', 'Lake', 35, 0, [3, 3]),
  W('Sunken Chapel', 'Lake', 57, 1, [3, 4]),
  W('Tidal Race', 'Estuary', 63, 9, [1, 3]),
  W('Oyster Beds', 'Estuary', 59, 4, [2, 3]),
  W('Foghorn Point', 'Open Coast', 51, 5, [3, 4]),
  W('Night Market Wharf', 'Harbour', 46, 2, [0, 3]),
  W('The Deep Ledger', 'Open Coast', 68, 6, [4, 4]),
];
export const DEPTH_BANDS = [
  { name: 'Surface', metres: '0–2 m' },
  { name: 'Shallows', metres: '2–5 m' },
  { name: 'Midwater', metres: '5–10 m' },
  { name: 'Deep', metres: '10–18 m' },
  { name: 'Abyss', metres: '18 m +' },
];
export const GROUND_COUNT = WATERS.length * DEPTH_BANDS.length;
export function groundName(water, band) {
  return `${water.name} · ${DEPTH_BANDS[band].name}`;
}
