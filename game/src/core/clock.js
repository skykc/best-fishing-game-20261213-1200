// The market day runs 05:00 to 19:00; the bell rings once at 18:00.
export const DAY_START = 300, BELL_AT = 1080, DAY_END = 1140;
export const PHASES = [
  { name: 'First Light', from: 300, bite: 1.35, sky: '#f7c98b' },
  { name: 'Morning Market', from: 420, bite: 1.15, sky: '#a8d8e8' },
  { name: 'Slack Noon', from: 660, bite: 0.8, sky: '#bfe6f2' },
  { name: 'Golden Hour', from: 960, bite: 1.45, sky: '#ffb26b' },
  { name: 'Bell Dusk', from: 1080, bite: 1.25, sky: '#e8846b' },
  { name: 'Lantern Night', from: 1110, bite: 1.1, sky: '#274b6d' },
];
export function phaseAt(minutes) {
  let current = PHASES[0];
  for (const p of PHASES) if (minutes >= p.from) current = p;
  return current;
}
export function minutesToBell(minutes) { return Math.max(0, BELL_AT - minutes); }
