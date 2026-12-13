// Mara Venn on the dock: hat, coat, boots and a rod that bends under load.
export function drawAngler(ctx, state) {
  const x = 392, feet = 512; // clear of the chain panel, at the dock's edge
  const lean = state.mode === 'fight' ? -10 : state.mode === 'power' ? 7 : 0;
  ctx.save(); ctx.translate(x, feet); ctx.rotate(lean * Math.PI / 180);
  // legs and boots
  ctx.strokeStyle = '#264653'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(-20, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(26, -6); ctx.stroke();
  ctx.fillStyle = '#14213d';
  ctx.fillRect(-36, -14, 30, 13); ctx.fillRect(14, -14, 32, 13);
  // yellow oilskin coat
  ctx.fillStyle = '#ffb703';
  ctx.beginPath(); ctx.moveTo(-26, -158); ctx.lineTo(28, -158);
  ctx.lineTo(36, -72); ctx.lineTo(-32, -72); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fb8500'; ctx.fillRect(-32, -92, 68, 10);
  // arms reaching to the rod grip
  ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(14, -146); ctx.lineTo(64, -118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -132); ctx.lineTo(48, -102); ctx.stroke();
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(66, -117, 9, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(50, -101, 9, 0, 7); ctx.fill();
  // head, hair and sou'wester hat
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(2, -182, 21, 0, 7); ctx.fill();
  ctx.fillStyle = '#5d4037';
  ctx.beginPath(); ctx.arc(-8, -176, 15, 0.6, 3.4); ctx.fill();
  ctx.fillStyle = '#e63946';
  ctx.beginPath(); ctx.ellipse(2, -198, 36, 10, -0.08, 0, 7); ctx.fill();
  ctx.fillRect(-20, -222, 44, 26);
  ctx.fillStyle = '#10222e';
  ctx.beginPath(); ctx.arc(12, -184, 3, 0, 7); ctx.fill();
  ctx.strokeStyle = '#10222e'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(10, -172, 7, 0.3, 2.2); ctx.stroke();
  ctx.restore();
  return { gripX: x + 62, gripY: feet - 118 };
}
export function rodTipFor(state, grip) {
  const bend = state.mode === 'fight' ? Math.min(64, state.tensionKg * 7) : 8;
  const lift = state.mode === 'power' ? -46 : state.mode === 'aim' ? -18 : -30;
  return { x: grip.x + 196, y: grip.y - 128 + lift + bend * 0.55, bend };
}
export function drawRod(ctx, grip, tip) {
  ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(grip.x - 34, grip.y + 22);
  ctx.quadraticCurveTo(grip.x + 96, grip.y - 96, tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = '#8d6e63'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(grip.x + 40, grip.y - 44);
  ctx.quadraticCurveTo(grip.x + 130, grip.y - 108, tip.x, tip.y); ctx.stroke();
  // reel
  ctx.fillStyle = '#adb5bd';
  ctx.beginPath(); ctx.arc(grip.x + 6, grip.y + 12, 15, 0, 7); ctx.fill();
  ctx.strokeStyle = '#343a40'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(grip.x + 6, grip.y + 12, 15, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(grip.x + 6, grip.y + 12);
  ctx.lineTo(grip.x + 24, grip.y + 26); ctx.stroke();
}
