// The fight: fish stamina vs line tension. Hold to reel (distance falls,
// tension climbs), release to let it run (tension falls, stamina drains
// slower). Snap at tension 1.0; land at distance 0 with stamina spent.
import { FIGHT } from '../config.js';

export function makeFight(catchInfo, rod, distance) {
  return {
    catch: catchInfo,
    distance, startDistance: distance,
    stamina: 40 + catchInfo.fight * 14 + catchInfo.kg * 3,
    maxStamina: 40 + catchInfo.fight * 14 + catchInfo.kg * 3,
    tension: 0.35, running: false, runTimer: 0, leaping: 0,
    rodPower: rod.power, rodReel: rod.reel, outcome: null,
  };
}
export function stepFight(f, reeling, dt, rng) {
  if (f.outcome) return f;
  f.runTimer -= dt;
  if (f.runTimer <= 0) {
    f.running = rng.chance(0.45 + f.catch.fight * 0.04) && f.stamina > 12;
    f.runTimer = rng.range(0.9, 2.2);
    if (f.running && rng.chance(0.3)) f.leaping = 0.7;
  }
  f.leaping = Math.max(0, f.leaping - dt);
  const tired = 1 - (f.stamina / f.maxStamina) * 0.55;
  if (reeling) {
    f.distance -= FIGHT.reelRate * f.rodReel * tired * dt;
    f.tension += (f.running ? 0.34 : 0.16) * (f.catch.fight / 7) / f.rodPower * dt * 2.2;
    f.stamina -= FIGHT.staminaDrain * (f.running ? 1.5 : 1) * dt;
  } else {
    f.tension -= 0.55 * dt;
    if (f.running) {
      f.distance += FIGHT.runRate * (f.catch.fight / 8) * dt;
      f.stamina -= FIGHT.staminaDrain * 0.8 * dt;
    } else {
      f.stamina -= FIGHT.staminaDrain * 0.25 * dt;
    }
  }
  f.tension = Math.max(0.05, f.tension);
  f.distance = Math.min(f.startDistance * 1.25, f.distance);
  if (f.tension >= FIGHT.snapAt) f.outcome = 'snapped';
  else if (f.distance <= 0 && f.stamina <= f.maxStamina * 0.45) f.outcome = 'landed';
  else if (f.distance <= 0) { f.distance = 4; f.tension = Math.min(0.9, f.tension + 0.12); }
  return f;
}
export function tensionZone(f) {
  if (f.tension >= FIGHT.tensionRed) return 'RED — RELEASE';
  if (f.tension >= FIGHT.tensionSafe) return 'tight';
  return 'safe';
}
