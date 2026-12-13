// Keyboard and mouse: space works the rod, number keys walk the spots.
export function bindInput(canvas, handlers) {
  addEventListener('keydown', (e) => {
    if (e.repeat && e.code !== 'Space') return;
    handlers.key(e.code, true);
    if (e.code === 'Space') e.preventDefault();
  });
  addEventListener('keyup', (e) => handlers.key(e.code, false));
  canvas.addEventListener('pointerdown', (e) => handlers.pointer(e.offsetX, e.offsetY, true));
  canvas.addEventListener('pointerup', () => handlers.pointer(0, 0, false));
}
export const HELP_KEYS = 'SPACE cast/strike/reel · 1-8 spots · B bait · R rod · L logbook · T shop · S sell · ENTER summary';
