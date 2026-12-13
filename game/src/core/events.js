// A tiny event bus: systems announce, the banner and audio listen.
const listeners = new Map();
export function onEvent(name, fn) {
  if (!listeners.has(name)) listeners.set(name, []);
  listeners.get(name).push(fn);
}
export function emitEvent(name, payload) {
  for (const fn of listeners.get(name) || []) fn(payload);
}
export const EVENTS = ['cast', 'bite', 'hooked', 'landed', 'escaped', 'sold', 'bought', 'bell'];
