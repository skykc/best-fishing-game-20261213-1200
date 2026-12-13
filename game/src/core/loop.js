// Fixed-step game loop so the fight feels the same on every machine.
export function startLoop(update, draw) {
  let last = performance.now(), acc = 0;
  function frame(now) {
    acc += Math.min(0.1, (now - last) / 1000); last = now;
    while (acc >= 1 / 60) { update(1 / 60); acc -= 1 / 60; }
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
