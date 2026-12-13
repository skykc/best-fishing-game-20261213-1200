// Canvas text helpers with the cove's poster lettering.
export function text(ctx, s, x, y, size = 16, colour = '#fff8e7', align = 'left', weight = 700) {
  ctx.font = weight + ' ' + size + 'px Georgia, serif';
  ctx.textAlign = align; ctx.fillStyle = colour;
  ctx.fillText(s, x, y);
}
export function panel(ctx, x, y, w, h, fill = 'rgba(4,32,44,0.82)', edge = '#ffd166') {
  ctx.fillStyle = fill; ctx.strokeStyle = edge; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
}
export function shadowText(ctx, s, x, y, size, colour, align = 'left') {
  text(ctx, s, x + 2, y + 2, size, 'rgba(0,0,0,0.55)', align, 900);
  text(ctx, s, x, y, size, colour, align, 900);
}
