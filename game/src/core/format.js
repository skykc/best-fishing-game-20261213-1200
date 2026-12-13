// Number and clock formatting for the heads-up display.
export function coins(n) { return Math.round(n).toLocaleString('en-US') + 'c'; }
export function kg(n) { return n.toFixed(2) + ' kg'; }
export function metres(n) { return n.toFixed(1) + ' m'; }
export function clockOf(minutes) {
  const h = Math.floor(minutes / 60) % 24, m = Math.floor(minutes % 60);
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}
export function signed(n, unit = '') { return (n >= 0 ? '+' : '') + n + unit; }
export function titleCase(s) { return s.replace(/\b\w/g, (c) => c.toUpperCase()); }
