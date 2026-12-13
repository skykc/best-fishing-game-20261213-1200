// 36 species. Each carries 4 size classes x 4 scale patterns = 16 catchable
// forms, so the ledger holds 576 forms in total. Fields: name, base price in
// coins per kg, typical kg, rarity 0-4, home depth band 0-4, body colour,
// fight strength 1-10, favourite bait family.
const S = (name, price, kg, rarity, band, color, fight, bait) =>
  ({ name, price, kg, rarity, band, color, fight, bait });
export const SPECIES = [
  S('Harbour Sprat', 6, 0.2, 0, 0, '#b9c9c4', 1, 'crumb'),
  S('Mud Gudgeon', 7, 0.4, 0, 1, '#8a7a5a', 1, 'worm'),
  S('Silver Dace', 9, 0.5, 0, 0, '#cfd8d2', 2, 'crumb'),
  S('Reed Perch', 12, 0.8, 0, 1, '#7d9b5e', 3, 'worm'),
  S('Canal Roach', 11, 0.7, 0, 1, '#a8b8a4', 2, 'crumb'),
  S('Silt Catfish', 16, 2.4, 0, 3, '#5d6066', 4, 'liver'),
  S('Brass Bream', 18, 1.6, 1, 2, '#c2a15c', 3, 'worm'),
  S('Tide Mullet', 15, 1.2, 0, 0, '#9db3ad', 3, 'crumb'),
  S('Stone Loach', 14, 0.3, 1, 3, '#77694f', 2, 'worm'),
  S('Glass Eel', 42, 0.6, 2, 4, '#cfe0da', 4, 'liver'),
  S('Ember Trout', 38, 1.4, 2, 1, '#b4653a', 6, 'fly'),
  S('Moon Carp', 30, 4.8, 1, 2, '#d8cfae', 5, 'dough'),
  S('Iron Pike', 34, 3.6, 1, 1, '#5e7263', 7, 'lure'),
  S('Velvet Tench', 26, 1.9, 1, 2, '#4e6b4a', 4, 'dough'),
  S('Harbour Bass', 44, 2.8, 2, 0, '#7e97a0', 7, 'lure'),
  S('Copper Chub', 22, 1.1, 1, 0, '#a9713f', 4, 'fly'),
  S('Dusk Zander', 48, 3.2, 2, 3, '#8b93a0', 7, 'lure'),
  S('Pearl Whitefish', 52, 1.0, 2, 2, '#e6e2d2', 5, 'fly'),
  S('Storm Mackerel', 28, 0.9, 1, 0, '#4a7d8f', 6, 'lure'),
  S('Lantern Angler', 95, 2.2, 3, 4, '#3c4a63', 8, 'liver'),
  S('Gilded Koi', 120, 3.0, 3, 2, '#d9a13b', 5, 'dough'),
  S('Frost Salmon', 88, 5.4, 3, 1, '#b7cdd6', 9, 'fly'),
  S('Abyss Ling', 76, 6.8, 3, 4, '#46586b', 8, 'liver'),
  S('Coral Grouper', 84, 7.5, 3, 3, '#c2704e', 8, 'lure'),
  S('Saffron Sole', 66, 1.8, 2, 3, '#d9b96a', 4, 'worm'),
  S('Ink Squid', 58, 1.5, 2, 4, '#5a4a72', 6, 'lure'),
  S('Briar Barbel', 40, 2.6, 2, 2, '#8c6a4a', 6, 'dough'),
  S('Mist Grayling', 46, 0.8, 2, 1, '#a9b8c4', 5, 'fly'),
  S('Tidal Sturgeon', 150, 14.0, 4, 3, '#6b7a72', 10, 'liver'),
  S('Sun Discus', 110, 0.7, 3, 2, '#e0a83e', 4, 'dough'),
  S('Night Heronfish', 98, 2.0, 3, 0, '#54606e', 7, 'fly'),
  S('Garnet Snapper', 92, 3.4, 3, 1, '#a63d3d', 8, 'lure'),
  S('Opal Turbot', 105, 4.2, 3, 3, '#cfc4a8', 7, 'worm'),
  S('Thorn Skate', 70, 5.6, 2, 4, '#7a6a58', 8, 'liver'),
  S('Amber Jack', 62, 4.6, 2, 0, '#c98f3f', 9, 'lure'),
  S('Ledger Leviathan', 400, 22.0, 4, 4, '#2e5d66', 10, 'liver'),
];
export const SIZE_CLASSES = [
  { name: 'Fry', mult: 0.45, priceMult: 0.7 },
  { name: 'Standard', mult: 1.0, priceMult: 1.0 },
  { name: 'Prime', mult: 1.7, priceMult: 1.45 },
  { name: 'Trophy', mult: 2.6, priceMult: 2.3 },
];
export const PATTERNS = [
  { name: 'Plain', priceMult: 1.0 },
  { name: 'Striped', priceMult: 1.12 },
  { name: 'Spotted', priceMult: 1.25 },
  { name: 'Gilded', priceMult: 1.6 },
];
export const FORM_COUNT = SPECIES.length * SIZE_CLASSES.length * PATTERNS.length;
export function formName(species, size, pattern) {
  return `${pattern.name} ${size.name} ${species.name}`;
}
