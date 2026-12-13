// One named art direction: "ledger ink over harbour dusk". Deep teal water,
// brass fittings, cream paper panels, vermilion only for danger and hot prices.
export const INK = '#0d2b33';
export const PAPER = '#f4ead2';
export const PAPER_DIM = '#e2d3ae';
export const BRASS = '#c9973f';
export const BRASS_LIGHT = '#e8c476';
export const TEAL_DEEP = '#07303c';
export const TEAL = '#0e4d5c';
export const TEAL_LIGHT = '#2b7f8f';
export const FOAM = '#cfe8e4';
export const VERMILION = '#d6452b';
export const GREEN = '#3f7d4e';
export const SKY_TOP = '#f2b880';
export const SKY_MID = '#e88f67';
export const SKY_LOW = '#7fb0b5';
export function rarityColor(rarity) {
  return ['#8fa8a3', '#3f7d4e', '#2b6f9e', '#7d4a9e', '#c9973f'][rarity] || INK;
}
export function rarityName(rarity) {
  return ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'][rarity] || 'Common';
}
