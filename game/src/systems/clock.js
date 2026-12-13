// Season clock: 4 seasons x 7 days, hours 05:00–21:00. Each cast costs
// minutes; when the hour turns, the market re-prices and weather may shift.
import { DAY } from '../config.js';
import { SEASONS, WEATHERS } from '../data/marketfolk.js';

export function makeClock() {
  return { season: 1, day: 3, hour: 17, minute: 20, weather: WEATHERS[5] };
}
export function seasonOf(clock) { return SEASONS[clock.season]; }
export function timeLabel(clock) {
  const hh = String(clock.hour).padStart(2, '0');
  const mm = String(clock.minute).padStart(2, '0');
  return `${hh}:${mm}`;
}
export function dayLabel(clock) {
  return `${seasonOf(clock).name} · Day ${clock.day} of 7`;
}
export function advance(clock, minutes, rng) {
  const before = clock.hour;
  clock.minute += minutes;
  while (clock.minute >= 60) { clock.minute -= 60; clock.hour += 1; }
  let events = [];
  if (clock.hour !== before) {
    events.push('market');
    if (rng.chance(0.35)) { clock.weather = rng.pick(WEATHERS); events.push('weather'); }
  }
  if (clock.hour >= DAY.endHour) events.push('dayEnd');
  return events;
}
export function nextDay(clock) {
  clock.day += 1; clock.hour = DAY.startHour; clock.minute = 0;
  if (clock.day > 7) { clock.day = 1; clock.season = (clock.season + 1) % 4; }
}
export function lightLevel(clock) {
  // 0 = dawn/dusk gloom, 1 = full noon. Drives sky and water colours.
  const t = (clock.hour + clock.minute / 60 - DAY.startHour) / (DAY.endHour - DAY.startHour);
  return Math.max(0.12, Math.sin(Math.PI * Math.min(1, Math.max(0, t))));
}
