// 18 baits in 6 families and 14 rods. Bait family match multiplies bite
// rate; rod power raises the safe tension ceiling and reel speed.
const B = (name, family, bonus, cost) => ({ name, family, bonus, cost });
export const BAITS = [
  B('Breadcrumb Cloud', 'crumb', 10, 2), B('Honey Crumb', 'crumb', 16, 5),
  B('Dockside Crust', 'crumb', 22, 9),
  B('Garden Worm', 'worm', 12, 3), B('Bloodworm Knot', 'worm', 20, 8),
  B('Nightcrawler', 'worm', 28, 14),
  B('Plain Dough', 'dough', 12, 3), B('Saffron Dough', 'dough', 21, 9),
  B('Moon Dough', 'dough', 30, 16),
  B('Dry Fly', 'fly', 14, 6), B('Ember Fly', 'fly', 24, 12),
  B('Glass Midge', 'fly', 34, 20),
  B('Brass Spoon', 'lure', 15, 7), B('Storm Jig', 'lure', 25, 13),
  B('Mirror Minnow', 'lure', 36, 22),
  B('Chicken Liver', 'liver', 16, 6), B('Squid Strip', 'liver', 27, 12),
  B('Ledger Offal', 'liver', 40, 26),
];
const R = (name, power, reel, cost) => ({ name, power, reel, cost });
export const RODS = [
  R('Bent Willow', 1.0, 1.0, 0), R('Harbour Cane', 1.1, 1.05, 40),
  R('Ferryman’s Pole', 1.2, 1.1, 90), R('Brassbound Rod', 1.3, 1.15, 160),
  R('Tideglass Rod', 1.4, 1.2, 260), R('Kelpwood Rod', 1.5, 1.28, 400),
  R('Admiral’s Rod', 1.65, 1.36, 600), R('Stormline Rod', 1.8, 1.45, 900),
  R('Cathedral Rod', 1.95, 1.55, 1300), R('Mirror Rod', 2.1, 1.65, 1900),
  R('Leviathan Rod', 2.3, 1.8, 2800), R('Ledger Rod', 2.55, 2.0, 4200),
  R('First Entry Rod', 2.85, 2.25, 6500), R('Mother of Tides Rod', 3.2, 2.6, 10000),
];
export function baitBonus(bait, species) {
  return bait.family === species.bait ? bait.bonus : Math.floor(bait.bonus / 4);
}
