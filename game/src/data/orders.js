// Dock orders: named customers, counted targets, coin rewards before the bell.
export const ORDERS = [
  ['Chef Bimo', 'Lantern Sprat', 5, 180], ['Widow Anka', 'Golden Eel', 1, 320],
  ['Cartographer Ilya', 'Parrot Wrasse', 2, 420], ['Bellkeeper Tomas', 'Old Bell Tuna', 1, 900],
  ['Innkeeper Sari', 'Amber Snapper', 4, 380], ['Ferryman Dodi', 'Estuary Mullet', 6, 260],
  ['Lighthouse Keeper Venn', 'Lanternfish Elder', 2, 520], ['Market Judge Rani', 'Serein Trout', 3, 400],
  ['Sailmaker Pita', 'Moonlit Squid', 3, 360], ['Herbalist Nia', 'Rainbow Smelt', 4, 300],
  ['Harbourmaster Gede', 'Channel Cobia', 2, 640], ['Grandmother Tide', 'any legendary', 1, 1500],
].map(([customer, species, target, reward]) => ({ customer, species, target, reward }));
