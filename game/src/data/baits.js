// Sixteen named baits; bonus lifts bite rate, price is paid at Anka's stall.
export const BAITS = [
  ['Dock Worm', 0, 0], ['Lantern Sprat Strip', 8, 20], ['Serein Shrimp', 12, 35],
  ['Bell-Brass Spoon', 15, 60], ['Kelp Crab Paste', 18, 55], ['Moon Moth Fly', 20, 70],
  ['Ember Glow Jig', 24, 95], ['Widow\'s Secret Dough', 28, 110], ['Cartographer\'s Feather', 30, 130],
  ['Deep Channel Squid', 34, 150], ['Golden Eel Skin', 38, 190], ['Tide-Pool Pearl', 42, 230],
  ['Bellkeeper\'s Chime Lure', 48, 300], ['Grandmother\'s Anise Cake', 52, 340],
  ['Storm Glass Minnow', 58, 420], ['The One-Bell Lure', 70, 600],
].map(([name, bonus, price]) => ({ name, bonus, price }));
