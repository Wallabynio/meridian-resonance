// SignalLine(canvas, {chapters, books, mini, go, lit}): every chapter a filament between Earth, below, and Mars, above,
// as tall as that day's signal delay. Returns draw(time, chapter in focus, set of lit chapters).
// A chapter needs: b (book), v (delay in minutes), h (0 on Earth to 1 on Mars), dark (no signal).
/* ---------- the signal: every chapter a filament between Earth and Mars ---------- */
window.SignalLine = function (cv, o) {
  const CH = o.chapters, BOOK = o.books, N = CH.length, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const x = cv.getContext('2d'); let W = 0, H = 0, D = 1, X = [], down = 0, moved = 0, sx = 0;
  const size = () => { D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; };
  const at = (A, i) => { i = clamp(i, 0, N - 1); const a = Math.floor(i), b = Math.min(N - 1, a + 1); return A[a] + (A[b] - A[a]) * (i - a); };
  const V = CH.map(c => c.v), q = k => V[clamp(k, 0, N - 1)], cr = i => { const a = Math.floor(i), t = i - a; return q(a) + .5 * t * (q(a + 1) - q(a - 1) + t * (2 * q(a - 1) - 5 * q(a) + 4 * q(a + 1) - q(a + 2) + t * (3 * (q(a) - q(a + 1)) + q(a + 2) - q(a - 1)))); };
  const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
  // No signal: the line sways slowly and never jumps to a new shape, and it eases in and out of the cut
  const LOST = CH.map(c => c.dark ? 1 : 0), still = matchMedia('(prefers-reduced-motion:reduce)').matches, sway = (i, t) => Math.sin(i * 4.3 + t * .8) + .7 * Math.sin(i * 7.9 - t * 1.1) + .45 * Math.sin(i * 12.7 + t * .6);
  const draw = (t, f, lit) => {
    if (cv.clientWidth !== W || cv.clientHeight !== H) size(); if (!W) return;
    x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
    const small = W < 700, base = H - (o.mini ? 26 : 38), K = Math.min(H * .7, base - 14) / 22.2, cur = Math.round(f), m = o.mini ? 0 : small ? 5 : 3.4, w = []; let s = 0;
    for (let i = 0; i < N; i++) { const g = 1 + m * Math.exp(-(((i - f) / 2.6) ** 2)); w.push(s + g / 2); s += g; } const pad = Math.max(16, (o.mini ? innerWidth : W) * .032); X = w.map(v => pad + v / s * (W - pad - Math.min(pad, 30)));
    const marsY = i => { return base - cr(i) * K + at(LOST, i) * sway(i, still ? 0 : t) * (o.mini ? 2.6 : 3.6); }, M = (N - 1) * 6;
    const g0 = x.createLinearGradient(0, base - 22 * K, 0, base); g0.addColorStop(0, 'rgba(217,61,74,.5)'); g0.addColorStop(.55, 'rgba(60,40,90,.16)'); g0.addColorStop(1, 'rgba(8,125,194,.55)'); x.fillStyle = g0; x.beginPath(); x.moveTo(X[0], base); for (let k = 0; k <= M; k++) x.lineTo(at(X, k / 6), marsY(k / 6)); x.lineTo(X[N - 1], base); x.fill();
    x.globalCompositeOperation = 'lighter';
    CH.forEach((c, i) => {
      const n = o.mini ? 0 : Math.exp(-(((i - f) / 2.4) ** 2)), on = !lit || lit.has(i), dim = on ? 1 : .12, top = base - c.v * K, a = (c.dark ? .12 : lit && on ? .85 : .3 + .6 * n) * dim, g = x.createLinearGradient(0, base, 0, top);
      g.addColorStop(0, `rgba(30,150,235,${a})`); g.addColorStop(.5, `rgba(190,190,225,${a * .35})`); g.addColorStop(1, `rgba(240,66,80,${a})`); x.strokeStyle = g; x.lineWidth = 1 + n * .8; x.beginPath(); x.moveTo(X[i], base); x.lineTo(X[i], top); x.stroke();
      if (!c.dark && !o.mini) for (const up of [0, 1]) { const u = (t * 1.1 / c.v + rnd(i + up * 50)) % 1, y = base - (up ? u : 1 - u) * c.v * K, L = 7 * (1 + n); x.fillStyle = up ? `rgba(120,205,255,${.45 + .5 * n})` : `rgba(255,140,150,${.45 + .5 * n})`; x.fillRect(X[i] - .6 - n * .5, y - L / 2, 1.2 + n, L); }
    });
    for (const [lw, a] of [[6, .12], [1.5, 1]]) { for (const mars of [1, 0]) { x.strokeStyle = mars ? `rgba(240,66,80,${a})` : `rgba(30,150,235,${a})`; x.lineWidth = lw; x.beginPath(); if (mars) for (let k = 0; k <= M; k++) k ? x.lineTo(at(X, k / 6), marsY(k / 6)) : x.moveTo(X[0], marsY(0)); else { x.moveTo(X[0], base); x.lineTo(X[N - 1], base); } x.stroke(); } }
    x.globalCompositeOperation = 'source-over'; const ny = i => base - CH[i].v * K * CH[i].h;
    if (!lit) { x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 1; x.beginPath(); CH.forEach((c, i) => { const y = ny(i); if (!i) return x.moveTo(X[i], y); const mx = (X[i] + X[i - 1]) / 2; x.bezierCurveTo(mx, ny(i - 1), mx, y, X[i], y); }); x.stroke(); }
    CH.forEach((c, i) => { const n = o.mini ? 0 : Math.exp(-(((i - f) / 2) ** 2)), on = !lit || lit.has(i); if (lit && !on) return; x.fillStyle = '#fff'; x.beginPath(); x.arc(X[i], ny(i), (lit ? 2.6 : 1.7) + n * 2, 0, 7); x.fill(); });
    if (!o.mini) { x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.arc(X[cur], ny(cur), 10, 0, 7); x.stroke(); }
    if (!o.mini) { x.font = `600 ${small ? 13 : 14}px ${getComputedStyle(document.body).fontFamily}`; x.textBaseline = 'top'; for (const b of [1, 2, 3]) { const a = CH.find(c => c.b === b).i; x.fillStyle = CH[cur].b === b ? '#F0F0FA' : '#a0a3b3'; x.fillText(small ? 'Book ' + b : BOOK[b], X[a], base + 12); } }
  };
  const pick = e => { const u = e.clientX - cv.getBoundingClientRect().left; let b = 0, d = 1e9; X.forEach((v, i) => { const k = Math.abs(v - u); if (k < d && (!o.lit || !o.lit() || o.lit().has(i))) { d = k; b = i; } }); return b; };
  if (!o.mini) cv.addEventListener('pointermove', e => { if (down) { moved += Math.abs(e.clientX - sx); sx = e.clientX; if (moved > 4) o.go(pick(e)); } });
  cv.addEventListener('pointerdown', e => { down = 1; moved = 0; sx = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch { } }); const upf = () => down = 0; cv.addEventListener('pointerup', upf); cv.addEventListener('pointercancel', upf);
  cv.addEventListener('click', e => { if (moved < 6) o.go(pick(e)); }); cv.setAttribute('aria-valuemax', N - 1);
  return draw;
};
