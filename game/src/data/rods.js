// Ten named rods; power stretches the cast, line strength sets the red zone.
export const RODS = [
  ['Mara\'s Dock Stick', 18, 3.0, 0], ['Bell Dock Bamboo', 24, 4.2, 120],
  ['Serein Willow', 30, 5.0, 260], ['Reef Ledge Carbon', 38, 6.5, 480],
  ['Widow Anka\'s Oak', 34, 8.0, 650], ['Kelp Forest Fibre', 44, 9.5, 900],
  ['Channel Hunter', 54, 12.0, 1400], ['Cartographer\'s Survey Rod', 48, 11.0, 1250],
  ['Bellkeeper\'s Bronze', 62, 15.0, 2100], ['Grandmother Tide Rod', 72, 19.0, 3200],
].map(([name, power, lineKg, price]) => ({ name, power, lineKg, price }));
