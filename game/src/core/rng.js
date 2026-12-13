// Seeded random source so a shared seed replays the same day on the cove.
export function makeRng(seed = 1) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
export function pick(rng, list) { return list[Math.floor(rng() * list.length) % list.length]; }
export function between(rng, lo, hi) { return lo + rng() * (hi - lo); }
export function chance(rng, p) { return rng() < p; }
