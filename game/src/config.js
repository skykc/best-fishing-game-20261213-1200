// Central tuning for TIDELEDGER. Every number the HUD prints comes from here
// or from the data tables, so the footer strip never lies about scale.
export const VIEW = { w: 1280, h: 720, waterline: 300, pierY: 452 };
export const DAY = { startHour: 5, endHour: 21, minutesPerCast: 24 };
export const MARKET = { swing: 0.85, floor: 0.35, ceiling: 3.4, hotThreshold: 1.8 };
export const FIGHT = {
  tensionSafe: 0.72, tensionRed: 0.88, snapAt: 1.0,
  reelRate: 26, runRate: 34, staminaDrain: 9, restRecover: 4,
};
export const CAST = { minDist: 18, maxDist: 96, perfectWindow: 0.08 };
export const SCORE = { perCoin: 10, perKg: 140, orderBonus: 900, legendaryBonus: 5000 };
export const SCALE = {
  species: 36, sizeClasses: 4, patterns: 4, forms: 576,
  waters: 24, depthBands: 5, grounds: 120, legendary: 12,
  baits: 18, rods: 14, buyers: 12, weathers: 8, seasons: 4, orders: 48,
};
export const FOOTER =
  '576 catchable forms · 120 fishing grounds · 12 legendary fish · 18 baits · ' +
  '14 rods · 12 buyers · 48 dock orders · 4 seasons · prices re-rolled every hour';
