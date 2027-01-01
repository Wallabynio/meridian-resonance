{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, coarse = matchMedia('(pointer:coarse)').matches, N = CH.length;
document.documentElement.classList.toggle('touch', coarse);
const BOOK = { 1: 'Fractured Horizons', 2: 'The Narrow Gate', 3: 'The Open Hand' }, BY = {}, IK = {};
CH.forEach((c, i) => { c.i = i; c.ms = Date.parse(c.d + 'T12:00Z'); c.dark = c.dl == null; c.v = c.dl ?? 22.2; c.h = { earth: 0, ring: .07, moon: .17, ship: .52, mars: 1 }[c.w]; BY[c.k] = c; });
IX.forEach(e => IK[e.id] = e);
const keep = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
const stretch = d => Math.round(64 + clamp((d - 3.2) / 18.8, 0, 1) * 56);
const LOGO = `<svg viewBox="0 0 188 100" aria-hidden="true"><defs><linearGradient id="lg"><stop stop-color="#087DC2"/><stop offset=".26" stop-color="#3FA8E0"/><stop offset=".5" stop-color="#fff"/><stop offset=".74" stop-color="#E8737D"/><stop offset="1" stop-color="#D93D4A"/></linearGradient></defs><path fill="url(#lg)" d="M99.96,50 L100,50 C100,77.62 77.62,100 50,100 C22.4,100 0,77.6 0,50 C0,22.41 22.4,0 50,0 C63.26,0 75.98,5.27 85.36,14.65 L76.52,23.49 C69.49,16.45 59.95,12.5 50,12.5 C29.3,12.5 12.5,29.31 12.5,50 C12.5,70.7 29.3,87.5 50,87.5 C70.71,87.5 87.5,70.71 87.5,50 L87.46,50 C87.46,22.39 109.85,0 137.47,0 C165.06,0 187.47,22.41 187.47,50 C187.47,77.6 165.06,100 137.47,100 C124.2,100 111.49,94.74 102.11,85.36 L110.95,76.52 C117.98,83.55 127.52,87.5 137.47,87.5 C158.16,87.5 174.97,70.7 174.97,50 C174.97,29.31 158.16,12.5 137.47,12.5 C116.75,12.5 99.96,29.29 99.96,50 Z"/></svg><span>Meridian<br>Resonance</span>`;
$('.brand').innerHTML = LOGO;
const st = { f: 0, to: 0 }, sky = Orrery($('#sky'), calm, 'js/earth.png'); sky.over = true;

/* ---------- files: each is fetched once, when it is first needed ---------- */
const BUILD = (document.currentScript.src.match(/\?.*$/) || [''])[0], got = {}; const load = f => got[f] ||= fetch('data/' + f + '.json' + BUILD).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete got[f]; throw e; });
const entry = id => load('entries' + IK[id].s).then(a => a.find(x => x.id === id)), prose = c => load('book' + c.r).then(a => a.find(x => x.k === c.k).h);

const loom = (cv, o) => SignalLine(cv, { chapters: CH, books: BOOK, ...o });
const drawRail = loom($('#rail'), { go: i => { learn('line'); go(i); } });

/* ---------- the film ---------- */
const film = $('#film'), say = $('.say'), TR = `<div class="trip">${[['elena-vazquez', 'Elena Vázquez', 'To know who is speaking.'], ['rachel-iverson', 'Rachel Iverson', 'No one to die on her watch.'], ['kaelin-drake', 'Kaelin Drake', 'Everyone home alive.']].map(p => `<figure><img src="characters/${p[0]}.webp" alt=""><figcaption><strong class="title">${p[1]}</strong>${p[2]}</figcaption></figure>`).join('')}</div>`;
const OP = [
 { im: 'earth-from-orbit', h: () => '<h1 class="title" style="font-stretch:122%">Meridian Resonance</h1><p>A hard science-fiction trilogy by Istvan Bakos.</p>' },
 { im: 'the-seam', h: () => '<h2 class="title">In 2095, warnings from Mars start saving lives on Earth.</h2>' },
 { im: 'lunar-chamber-echoes', h: () => '<h2 class="title">They speak in the voice of Elena Vázquez’s dead sister.</h2>' },
 { trip: 1, h: () => '' },
 { im: 'hollow-core', h: () => '<h2 class="title">Would you let go of someone you love, if holding on meant feeding the thing that took them?</h2>' }];
const K = OP.length, unit = () => film.clientHeight * (coarse ? 1 : .85), LAST = K + N - 1;
$('.run').innerHTML = '<i></i>'.repeat(K + N);
const seen = {}, CROP = [[1, 50, 50], [1.5, 28, 42], [1.42, 72, 56], [1.7, 50, 60], [1.55, 36, 64], [1.5, 66, 36]]; CH.forEach(c => c.n2 = seen[c.img] = (seen[c.img] ?? -1) + 1);
const shot = i => i < K ? OP[i] : { im: CH[i - K].img, c: CROP[CH[i - K].n2 % 6] }, pos = s => s ? `transform-origin:${s[1]}% ${s[2]}%;` : '';
function dress(el, i) { if (el.dataset.i === String(i)) return; el.dataset.i = i; const s = shot(i); el.className = 'pic' + (s.trip ? ' bare' : ''); el.innerHTML = s.trip ? TR : s.im ? `<img src="images/${s.im}.webp" alt="" style="${pos(s.c)}">` : ''; }
let was = -1, P = 0, lastS = -1, rest = 0, lastTop = 0, pull = null, grab = null, swallow = false; let [lo, hi] = $('#reel').children; const ED = $$('.edge'), warm = {};
const intro = () => Math.round(P) < K, cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
const ini = n => n.replace(/^(The|A|An) /i, '').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase(), ph = (f, n) => f ? `<img src="characters/${f}-face.webp" alt="" loading="lazy">` : esc(ini(n));
// the people in this chapter: those who stay slide along, the rest come and go
const castEl = $('.cast'), castNow = new Map();
function cast(c) {
  const small = innerWidth <= 800 || innerHeight < 500, step = innerHeight < 500 ? 56 : small ? 62 : 78, room = Math.max(3, Math.floor(castEl.clientWidth / step)), tl = c ? c.f.findIndex(p => c.who.startsWith(p[0].split(' ')[0])) : -1, all = c ? (tl > 0 ? [c.f[tl], ...c.f.filter((_, i) => i !== tl)] : c.f) : [], list = all.length > room ? all.slice(0, room - 1) : all.slice();
  const items = list.map((p, i) => ({ key: p[1] || p[0], p, tell: !i && tl >= 0 })); if (all.length > list.length) items.push({ key: '+', more: all.length - list.length });
  const used = new Set(), left = innerWidth <= 800 && innerHeight >= 500;
  items.forEach((it, i) => { used.add(it.key); let b = castNow.get(it.key), fresh = !b; const x = left ? i * step : -(items.length - 1 - i) * step;
    if (fresh) { b = document.createElement('button'); castNow.set(it.key, b); castEl.append(b); b.innerHTML = it.more ? `<span class="ph"></span><span>others</span>` : `<span class="ph">${ph(it.p[2], it.p[0])}</span><span>${esc(cap(it.p[0]))}</span>`; if (it.p) { if (it.p[1] && IK[it.p[1]]) b.dataset.to = 'x-' + it.p[1]; else b.disabled = true; } b.style.transform = `translate(${x}px,26px) scale(.7)`; b.style.opacity = 0; void b.offsetWidth; }
    if (it.more) { $('.ph', b).textContent = '+' + it.more; b.dataset.to = 'x-c-' + c.k; } b.className = it.tell ? 'tell' + (c.w === 'mars' ? ' mars' : '') : ''; b.style.transitionDelay = fresh ? i * 45 + 'ms' : '0ms'; b.style.transform = `translate(${x}px,0)`; b.style.opacity = 1; b.style.pointerEvents = ''; });
  castNow.forEach((b, k) => { if (!used.has(k)) { castNow.delete(k); b.style.transitionDelay = '0ms'; b.style.opacity = 0; b.style.transform += ' scale(.6)'; b.style.pointerEvents = 'none'; setTimeout(() => b.remove(), 500); } });
}
const words = c => `<h2 class="title" style="font-stretch:${stretch(c.v)}%">${esc(c.t)}</h2><p>${esc(c.date)}<br>${esc(c.who)}, ${esc(c.where)}</p><div class="do"><button class="go" data-to="read-${c.k}">Read</button><button class="alt" data-to="x-c-${c.k}">Behind the chapter</button></div>`;
// the sky keeps clear of the words: every chapter's words are laid out once, unseen, and the sky fits above the highest title
function clear() {
  if (innerHeight < 500) return sky.fit(); const box = film.cloneNode(); box.className = 'lay'; box.style.visibility = 'hidden'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<div class="hold">' + CH.map(c => `<div class="say">${words(c)}</div>`).join('') + '</div>'; document.body.append(box);
  const g = document.createRange(), at = $$('.title', box).map((h, i) => { g.selectNodeContents(h); const r = g.getBoundingClientRect(); return { ms: CH[i].ms, top: h.getBoundingClientRect().top, right: r.right }; }); box.remove(); sky.fit(innerWidth <= 600 ? 80 : 62, at);
}
function caption(cur) {
  if (cur >= K && was >= K && cur !== was) learn('move'); was = cur; $('.way [data-step="-1"]').disabled = !cur; $('.way [data-step="1"]').disabled = cur === LAST;
  const a = cur < K, c = a ? CH[0] : CH[cur - K]; st.to = c.i; film.classList.toggle('intro', a); document.body.classList.toggle('opening', a); film.classList.toggle('bare', !!(a && OP[cur].trip)); say.classList.toggle('tell', a && cur > 0);
  say.innerHTML = a ? OP[cur].h() : words(c);
  cast(a ? null : c); sky.noise = c.dark ? 1 : 0; const r = $('#rail'); r.setAttribute('aria-valuenow', c.i); r.setAttribute('aria-valuetext', `${c.t}, ${c.date}`);
}
function go(i, now) { film.scrollTop = (clamp(i, 0, N - 1) + K) * unit(); if (now) { P = i + K; lastS = -1; } }
// touch: the picture opens under the finger, and one swipe is one picture
film.addEventListener('pointerdown', e => { swallow = false; if (e.pointerType === 'mouse' || e.target.id === 'rail') return; grab = { x: e.clientX, y: e.clientY, t: performance.now(), p: Math.round(film.scrollTop / unit()), d: 0, id: e.pointerId }; });
addEventListener('pointermove', e => { sky.pointer(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); if (!grab || e.pointerId !== grab.id) return; const dx = grab.x - e.clientX, dy = grab.y - e.clientY; grab.d = (Math.abs(dx) > Math.abs(dy) ? dx / innerWidth : dy / innerHeight) / .5; if (Math.hypot(dx, dy) > 10) { swallow = true; pull = grab.p + clamp(grab.d, -1, 1); } });
const letGo = e => { if (!grab || e.pointerId !== grab.id) return; const g = grab; grab = null; if (pull == null) return; pull = null; const quick = Math.abs(g.d) / Math.max(1, performance.now() - g.t) > .0009, s = Math.abs(g.d) > .32 || quick && Math.abs(g.d) > .06 ? Math.sign(g.d) : 0; film.scrollTop = clamp(g.p + s, 0, LAST) * unit(); };
addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo); film.addEventListener('click', e => { if (swallow) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
function reel(now, dt) {
  const U = unit(), top = film.scrollTop; if (Math.abs(top - lastTop) > 1) { lastTop = top; rest = now; } if (pull != null) rest = now;
  const raw = clamp(pull ?? top / U, 0, LAST), want = now - rest > 170 ? Math.round(raw) : raw; if (Math.abs(want - P) > 1.6) P = Math.round(want) - Math.sign(want - P) * .98;
  P += (want - P) * (calm ? 1 : 1 - Math.exp(-dt * (pull != null ? 16 : 4.2))); if (Math.abs(want - P) < .0006) P = want;
  const a = Math.min(Math.floor(P), LAST - 1), fr = P - a, cur = Math.round(P); if (hi.dataset.i === String(a) || lo.dataset.i === String(a + 1)) [lo, hi] = [hi, lo]; dress(lo, a); dress(hi, a + 1); lo.style.zIndex = 0; hi.style.zIndex = 1;
  for (const k of [a + 2, a + 3, a - 1]) if (k >= 0 && k <= LAST) { const s = shot(k).im; if (s && !warm[s]) (warm[s] = new Image()).src = `images/${s}.webp`; }
  const H = film.clientHeight, y = H * sky.seat()[1]; let q = clamp((fr - .12) / .8, 0, 1); q = q * q * (3 - 2 * q); const t1 = (1 - q) * y, b1 = (1 - q) * (H - y);
  lo.style.clipPath = 'none'; lo.style.visibility = 'visible'; hi.style.clipPath = `inset(${t1}px 0 ${b1}px 0)`; hi.style.visibility = q > 0 ? 'visible' : 'hidden';
  const zoom = (el, i, v) => { const im = el.firstElementChild; if (im && im.tagName === 'IMG') im.style.transform = `scale(${(shot(i).c ? shot(i).c[0] : 1) * v})`; }; zoom(lo, a, 1.05 - .03 * q); zoom(hi, a + 1, 1.2 - .15 * q);
  ED.forEach((e, i) => { e.style.opacity = q > 0 && q < 1 ? 1 : 0; e.style.top = (i ? H - b1 : t1) + 'px'; });
  if (cur !== lastS) { lastS = cur; caption(cur); } if (P === want && now - rest > 500) mark(cur < K ? '' : CH[cur - K].k);
  $('#sky').style.opacity = film.classList.contains('intro') ? 0 : 1;
}

/* ---------- the hints: one line, one place, one thing at a time. They follow where the visitor is, rest once seen, and come round again ---------- */
const TAP = coarse ? 'Tap' : 'Click', GO = coarse ? 'Swipe up' : 'Scroll down', BACK = coarse ? 'down' : 'up', HINT = {
 start: GO + ' to begin.', on: `${GO} to go on, ${BACK} to go back.`,
 move: `${GO} for the next chapter, ${BACK} to go back.` + (coarse ? '' : ' The arrow keys work too.'), faces: TAP + ' a face to see who they are.', worlds: TAP + ' Earth or Mars to see the places there.',
 line: 'Drag along the line to reach any chapter.', behind: 'Behind the chapter opens everything about it.',
 read: 'Scroll to read. The next chapter follows.', size: 'Aa changes the size of the text.', made: 'Behind it opens everything about this chapter.',
 turn: (coarse ? 'Swipe' : 'Drag') + ' the planet to turn it.', world: 'Choose a place. Back returns to the story.', file: 'Anything in blue opens. Back brings you back.', mini: TAP + ' the line to go to one of these chapters.', search: 'Search looks inside the books too.' };
// what can be said where; how many visits pass between two hints; and whether a pause brings one back
const SAY = { title: [['start'], 1, 9], opening: [['on'], 99, 7], film: [['move', 'faces', 'worlds', 'line', 'behind'], 1, 20], read: [['read', 'size', 'made'], 2, 0], world: [['turn', 'world'], 1, 9], file: [['file', 'mini'], 3, 0], index: [['search'], 3, 0] };
const hintEl = $('#hint'), heard = {}, done = {}, visits = {}, lastAt = {}; let hinting = '', hintAt = 0, place = '', since = 0, still = 0;
const learn = k => { done[k] = 1; if (hinting === k) unhint(); };
function unhint() { hinting = ''; delete document.body.dataset.hint; hintEl.classList.remove('on'); still = performance.now(); }
function hint(k, on) { hinting = k; hintAt = performance.now(); heard[k] = lastAt[on] = visits[on]; document.body.dataset.hint = k; $('span', hintEl).textContent = HINT[k]; hintEl.classList.add('on'); if (on === 'read') rb.classList.remove('away'); }
for (const t of ['pointerdown', 'keydown', 'wheel']) addEventListener(t, () => still = performance.now(), { passive: true });
setInterval(() => {
  if (document.hidden) return; const B = document.body.classList, now = performance.now(), on = B.contains('index') ? 'index' : B.contains('file') ? 'file' : B.contains('read') ? 'read' : world ? 'world' : !intro() ? 'film' : Math.round(P) ? 'opening' : 'title';
  const spot = on + (on === 'file' ? here : on === 'world' ? world : on === 'index' ? '' : on === 'opening' || on === 'film' ? Math.round(P) : on === 'read' ? st.to : '');
  if (spot !== place) { if (hinting) unhint(); place = spot; since = still = now; visits[on] = (visits[on] || 0) + 1; return; }
  if (on === 'index' && index.scrollTop > 12 || on === 'file' && innerWidth <= 800 && file.scrollTop > innerHeight * .25) return hinting ? unhint() : 0;
  if (hinting) { if (on === 'read' ? now - hintAt > 2500 && st.rf > .02 || now - hintAt > 9000 : on !== 'title' && now - hintAt > 12000) unhint(); return; }
  if (on !== 'index' && on !== 'file' && on !== 'read' && !world && Math.abs(P - Math.round(P)) > .001) return;
  const [all, gap, pause] = SAY[on], can = all.filter(k => (k !== 'faces' || $('.cast button:enabled')) && (k !== 'mini' || drawMini)), n = visits[on], oldest = can.slice().sort((a, b) => (heard[a] ?? -1) - (heard[b] ?? -1))[0]; if (!oldest) return;
  if (pause && now - still > pause * 1000) return hint(oldest, on);                                   // someone has stopped: offer the next thing
  if (now - since < 900 || lastAt[on] === n || lastAt[on] != null && n - lastAt[on] < gap || on === 'opening' || on === 'read' && st.rf > .02) return;
  const k = on === 'film' ? can.find(k => heard[k] == null) || can.filter(k => n - heard[k] >= (done[k] ? 14 : 8)).sort((a, b) => heard[a] - heard[b])[0] : oldest; if (k) hint(k, on);
}, 250);

/* ---------- reading: one unbroken page from the first line to the last ---------- */
const rd = $('#read'), rb = $('#rb'); let secs = [], adding = false, rTop = 0, rs = clamp(keep.get('mr-size') ?? 1, 0, 3); const RS = innerWidth < 600 ? [17, 19, 21.5, 24.5] : [18.5, 21, 24, 27.5]; document.documentElement.style.setProperty('--rs', RS[rs] + 'px');
async function addSec(i, at) {
  const c = CH[i], h = await prose(c), s = document.createElement('section'); s.dataset.i = i; const z = shot(i + K).c;
  s.innerHTML = `<div class="pin0"><div class="pic"><img src="images/${c.img}.webp" alt="" style="${pos(z)}transform:scale(${z[0] * 1.05})"></div><div class="hd"><h2 class="title" style="font-stretch:${stretch(c.v)}%">${esc(c.t)}</h2><p>${c.b === (CH[i - 1] || {}).b ? '' : BOOK[c.b] + '. '}${esc(c.date)}. ${esc(c.who)}, ${esc(c.where)}</p></div></div><div class="lead"></div>`;
  const art = document.createElement('article'); art.innerHTML = h; s.append(art); at ? rd.insertBefore(s, at) : rd.append(s); return s;
}
async function read(i, find) {
  document.body.classList.add('read'); rd.classList.add('on'); rb.classList.remove('away');
  if (secs.some(s => +s.dataset.i === i) && !find) return; const r = keep.get('mr-read'); rd.innerHTML = ''; secs = []; adding = true;
  try { secs = [await addSec(i)]; } catch { rd.innerHTML = '<p style="padding:40vh var(--g)">This chapter didn’t load. Check your connection, then open it again.</p>'; adding = false; return; }
  if (i) { const b = document.createElement('button'); b.className = 'alt up'; b.textContent = 'Previous chapter: ' + CH[i - 1].t; b.onclick = () => { secs = []; to('read-' + CH[i - 1].k); }; secs[0].prepend(b); b.style.position = 'absolute'; }
  adding = false; rTop = 0; rd.scrollTop = 0;
  if (find) { const p = $$('article p', secs[0]).find(p => p.textContent.toLowerCase().includes(find)); if (p) { const t = p.textContent, k = t.toLowerCase().indexOf(find); if (!p.children.length) { p.innerHTML = esc(t.slice(0, k)) + '<mark>' + esc(t.slice(k, k + find.length)) + '</mark>' + esc(t.slice(k + find.length)); } p.scrollIntoView({ block: 'center' }); } }
  else if (r && r.k === CH[i].k && r.y > .01) { const a = $('article', secs[0]); rd.scrollTop = a.offsetTop + r.y * a.offsetHeight - innerHeight * .5; }
  rd.focus({ preventScroll: true });
}
let rLast = 0;
function readTick(now) {
  const y = rd.scrollTop, vh = rd.clientHeight; if (!secs.length) return; if (y === rLast && secs.ok) return; rLast = y; secs.ok = 1;
  if (!adding && y + vh * 3 > rd.scrollHeight) { const n = +secs[secs.length - 1].dataset.i + 1; if (n < N) { adding = true; addSec(n).then(s => { secs.push(s); secs.ok = 0; adding = false; }, () => setTimeout(() => adding = false, 3000)); } }
  let cur = secs[0]; secs.forEach((s, k) => { const top = s.offsetTop - y; if (top < vh * .5) cur = s; if (k && top > -vh * 1.2 && top < vh) { let q = clamp((vh * .62 - top) / (vh * 1.15), 0, 1); q = q * q * (3 - 2 * q); const pc = $('.pic', s); pc.style.clipPath = `inset(${(1 - q) * 50}% 0)`; $('.hd', s).style.opacity = clamp(q * 3 - 1.6, 0, 1); } });
  const c = CH[+cur.dataset.i], a = $('article', cur), f = clamp((y + vh * .5 - cur.offsetTop - a.offsetTop) / a.offsetHeight, 0, 1), left = Math.ceil(c.n * (1 - f) / 240);
  st.rf = f; $('i', rb).style.transform = `scaleX(${f})`; $('p', rb).textContent = `${c.t}, ${left > 1 ? left + ' minutes left' : 'nearly done'}`; if (Math.abs(y - rTop) > 12) { rb.classList.toggle('away', y > rTop && f > .01); rTop = y; }
  if (st.to !== c.i) { st.to = c.i; go(c.i, true); } mark('read-' + c.k); clearTimeout(readTick.t); readTick.t = setTimeout(() => keep.set('mr-read', { k: c.k, y: f }), 400);
}

/* ---------- an entry: a person, a place, a thing, a topic, or what is behind a chapter ---------- */
const file = $('#file'); let drawMini = null, lit = null;
const chOf = h => { const s = new Set(); for (const m of h.matchAll(/href="#(b\d-[a-z]+\d*)"/g)) if (BY[m[1]]) s.add(BY[m[1]].i); return s; };
async function openFile(id) {
  const e = IK[id]; if (!e) return to('contents'); const c = id.startsWith('c-') && BY[id.slice(2)], im = e.p ? `characters/${e.p}.webp` : `images/${c ? c.img : e.im}.webp`, name = c ? c.t : e.t;
  let d; try { d = await entry(id); } catch { d = { parts: [{ n: '', s: [{ n: '', t: 'This didn’t load', h: '<p>Check your connection, then open it again.</p>' }] }] }; }
  const tabs = []; let body = ''; d.parts.forEach((p, pi) => { const grp = p.n && p.n !== 'intro'; if (grp) { tabs.push([p.n.split(':')[0] === 'How it looks' && p.n.includes(':') ? p.n.split(': ')[1] + ', how it looks' : p.n, 's' + pi]); body += `<p class="pt" id="s${pi}">${esc(p.n)}</p>`; } p.s.forEach((s, si) => { const k = `s${pi}-${si}`; if (!grp) tabs.push([s.n || s.t || 'About', k]); body += `<section id="${k}">${s.t || s.n ? `<h2>${esc(s.t || s.n)}</h2>` : ''}${s.h}</section>`; }); });
  const all = d.parts.map(p => p.s.map(s => s.h).join('')).join(''); lit = /overview|book|craft|story|life|rule/.test(e.k) ? new Set() : c ? new Set([c.i]) : e.ch.length ? new Set(e.ch.map(k => BY[k] && BY[k].i).filter(v => v != null)) : chOf(all); if (!lit.size) lit = null;
  file.innerHTML = `<div class="side"><img src="${im}" alt=""><div class="who"><h1 class="title">${esc(name)}</h1>${c ? `<p>${esc(c.date)}. ${esc(c.who)}, ${esc(c.where)}</p><p><button class="go" data-to="read-${c.k}">Read</button></p>` : e.l ? `<p>${esc(cap(e.l))}</p>` : ''}</div>${lit ? `<div class="rl"><canvas aria-hidden="true"></canvas><p>${c ? 'Where it falls in the trilogy' : `In ${lit.size} chapter${lit.size > 1 ? 's' : ''}. Choose one to go there`}</p></div>` : ''}</div>
  <div class="body" tabindex="0">${tabs.length > 1 ? `<div class="nav">${tabs.map(t => `<button data-sec="${t[1]}">${esc(t[0])}</button>`).join('')}</div>` : ''}<div class="doc">${body}</div></div>`;
  $$('.doc code', file).forEach(x => { const m = /^#[0-9a-f]{6}$/i.exec(x.textContent.trim()); if (m && !x.parentElement.querySelector('.sw')) { const s = document.createElement('span'); s.className = 'sw'; s.style.background = m[0]; x.prepend(s); } });
  $$('.doc table', file).forEach(t => { const w = document.createElement('div'); w.className = 'tw'; t.replaceWith(w); w.append(t); });
  $$('.doc figure', file).forEach(f => { const b = document.createElement('div'); b.innerHTML = '<button data-copy>Copy</button><button data-all>Show all</button>'; f.append(b); });
  drawMini = lit ? loom($('.rl canvas', file), { mini: 1, go: i => to(CH[i].k), lit: () => lit }) : null; file.setAttribute('aria-label', name);
  const sc = innerWidth > 800 ? $('.body', file) : file, nv = $$('.nav button', file), spy = () => { let a = nv[0]; nv.forEach(b => { const s = document.getElementById(b.dataset.sec); if (s && s.getBoundingClientRect()  .top < (innerWidth > 800 ? 150 : 210)) a = b; }); nv.forEach(b => { if ((b.getAttribute('aria-current') === 'true') !== (b === a)) { b.setAttribute('aria-current', b === a); if (b === a) b.parentElement.scrollLeft = b.offsetLeft - 40; } }); }; if (nv.length) { sc.addEventListener('scroll', spy, { passive: true }); spy(); } file.onscroll = innerWidth > 800 ? null : () => { document.body.classList.toggle('solid', file.scrollTop > 120); if (nv.length) spy(); }; document.body.classList.remove('solid');
  file.scrollTop = 0; file.classList.add('on'); document.body.classList.add('file'); $('.body', file).focus({ preventScroll: true });
}

/* ---------- contents and search ---------- */
const index = $('#index'), ls = $('.ls'), find = $('#find'), of = (...k) => IX.filter(e => k.includes(e.k)), az = a => a.slice().sort((x, y) => x.t.replace(/^The /, '').localeCompare(y.t.replace(/^The /, '')));
const row = (e, f) => `<button data-to="x-${e.id}">${f ? `<span class="f">${ph(e.p, e.t)}</span>` : ''}<span>${esc(e.t)}${e.l ? `<small>${esc(cap(e.l))}</small>` : ''}</span></button>`, c3 = (a, f) => `<div class="c3">${a.map(e => row(e, f)).join('')}</div>`;
const LEAD = 'elena-vazquez kaelin-drake rachel-iverson aurk dora-mavridou daniel-rocha soria-vazquez'.split(' ').map(s => IK['p-' + s]), picBtn = e => `<button data-to="x-${e.id}"><img src="${e.p ? `characters/${e.p}` : `images/${e.im}`}.webp" alt="" loading="lazy"><span>${esc(e.t)}</span></button>`;
const scene = c => `<span class="t-strip">${c.s.map(s => `<i class="is-${s[1]}" style="flex-grow:${s[0]}" title="${esc(s[2])}"></i>`).join('')}</span>`, mean = b => { const L = CH.filter(c => c.b === b); return L.reduce((n, c) => n + +c.p, 0) / L.length; }, pick = (...ids) => c3(ids.map(i => IK[i]).filter(Boolean));
const onward = () => { const r = keep.get('mr-read'), c = r && BY[r.k]; return c ? `<button class="go on" data-to="read-${c.k}">Continue reading ${esc(c.t)}</button>` : ''; };
const GR = {
 Chapters: () => `<div class="do">${onward()}</div>` + pick('overview', 'people-by-chapter', 'places-by-chapter', 'book1', 'book2', 'book3') + [1, 2, 3].map(b => { let act = ''; const L = CH.filter(c => c.b === b), m = mean(b); return `<div class="bk"><h3>${BOOK[b]}</h3><span>How strongly it pulls: ${m.toFixed(2)} of 5</span></div><div class="mr-progress__track"><div class="mr-progress__fill" style="width:${m * 20}%"></div></div>` + L.reduce((h, c) => { if (c.act !== act) { h += (act ? '</div>' : '') + `<h4>${/logue/.test(c.act) ? '' : esc(c.act)}</h4><div class="c3">`; act = c.act; } return h + `<button data-to="${c.k}"><span class="f">${ph((c.f.find(p => c.who.startsWith(p[0].split(' ')[0])) || c.f[0] || [])[2], c.who)}</span><span class="ch">${esc(c.t)}<small>${esc(c.date)}. ${esc(c.where)}</small>${scene(c)}</span><span class="pull" title="How strongly the chapter pulls, out of 5">${c.p}</span></button>`; }, '') + '</div>'; }).join(''),
 People: () => `<div class="big">${LEAD.map(picBtn).join('')}</div>${pick('cast-overview', 'people-by-chapter', 'who-knows-what')}<h3>Everyone else</h3>${c3(az(of('person').filter(e => !LEAD.includes(e))), 1)}<h3>Faces along the way</h3>${c3(az(of('face')))}<h3>Crowds</h3>${c3(az(of('crowd')))}`,
 Places: () => `<div class="big w">${of('place').map(picBtn).join('')}</div>${pick('world', 'places-by-chapter')}<h3>Rooms and streets</h3>${c3(az(of('room', 'state')))}`,
 'The world': () => `<h3>Before you read</h3>${pick('before-you-read')}<h3>What is true</h3>${c3(of('story').filter(e => e.id !== 'before-you-read'))}${pick('who-knows-what', 'world')}<h3>How people live</h3>${pick('life-overview')}${c3(of('life'))}`,
 Things: () => `<h3>Objects</h3>${pick('things-overview')}${c3(az(of('thing')))}<h3>Ships and vehicles</h3>${c3(az(of('ship')))}<h3>Plants, animals and small things</h3>${c3(az(of('nature', 'prop', 'suit')))}`,
 'The look': () => `<h3>Start here</h3>${pick('look-overview', 'look-chapters', 'look-people', 'look-rooms', 'look-things')}<h3>What every picture shares</h3>${c3(of('rule'))}` + [1, 2, 3].map(b => `<h3>Pictures for ${BOOK[b]}</h3>${c3(of('picture').filter(e => e.id.startsWith('s-sc-b' + b)))}`).join(''),
 'The craft': () => `<h3>How well the books read</h3>${pick('benchmarks')}<h3>How they are made</h3>${pick('craft', 'how-chapters-work', 'book1', 'book2', 'book3')}` };
let grp = 'Chapters'; $('.gr nav').innerHTML = Object.keys(GR).map(g => `<button data-g="${g}">${g}</button>`).join('');
function group(g) { grp = g; $$('.gr nav button').forEach(b => b.setAttribute('aria-current', b.dataset.g === g && !find.value.trim())); ls.innerHTML = GR[g](); ls.dataset.g = g; }
const fold = s => s.toLowerCase().replace(/[’‘]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let bank = null, job = 0; const strip = h => { const d = new DOMParser().parseFromString(h.replace(/<\/(p|li|td|dd|dt|h3|figure)>/g, ' $&'), 'text/html'); return d.body.textContent.replace(/\s+/g, ' '); };
async function everything() { if (bank) return bank; const es = [...new Set(IX.map(e => e.s))], rs = [...new Set(CH.map(c => c.r))]; const [E, R] = await Promise.all([Promise.all(es.map(s => load('entries' + s))), Promise.all(rs.map(r => load('book' + r)))]); return bank = { p: R.flat().map(x => ({ c: BY[x.k], t: strip(x.h) })), e: E.flat().filter(x => IK[x.id]).map(x => ({ e: IK[x.id], t: strip(x.parts.map(p => p.s.map(s => s.t + ' ' + s.h).join(' ')).join(' ')) })) }; }
const snip = (t, k, n) => { const a = Math.max(0, k - 70), b = Math.min(t.length, k + n + 110); return (a ? '…' : '') + esc(t.slice(a, k)) + '<em>' + esc(t.slice(k, k + n)) + '</em>' + esc(t.slice(k + n, b)) + (b < t.length ? '…' : ''); };
find.addEventListener('input', () => { const q = find.value.trim(), f = fold(q), me = ++job; if (f.length < 2) return group(grp); $$('.gr nav button').forEach(b => b.setAttribute('aria-current', false));
  const names = IX.filter(e => e.k !== 'chapter' && fold(e.t).includes(f)).sort((a, b) => fold(a.t).indexOf(f) - fold(b.t).indexOf(f)).slice(0, 18), chs = CH.filter(c => fold(c.t).includes(f));
  const top = (chs.length ? `<h3>Chapters</h3><div class="c3">${chs.map(c => `<button data-to="${c.k}"><span>${esc(c.t)}<small>${BOOK[c.b]}, ${esc(c.date)}</small></span></button>`).join('')}</div>` : '') + (names.length ? `<h3>Entries</h3>${c3(names, 0)}` : ''); ls.innerHTML = top + (f.length > 2 ? '<p class="meta">Searching the books…</p>' : ''); index.scrollTop = 0;
  if (f.length > 2) setTimeout(async () => { if (me !== job) return; let B; try { B = await everything(); } catch { if (me === job) ls.innerHTML = top + '<p>The full text didn’t load. Check your connection and type again.</p>'; return; } if (me !== job) return; const low = q.toLowerCase(), hit = (a, n) => { const r = []; for (const x of a) { const k = x.t.toLowerCase().indexOf(low); if (k >= 0) { x.k = k; r.push(x); } } return r; }, p = hit(B.p), e = hit(B.e).filter(x => !names.includes(x.e));
    ls.innerHTML = top + (p.length ? `<h3>In the books, ${p.length} chapter${p.length > 1 ? 's' : ''}</h3>${p.slice(0, 40).map(x => `<button class="hit" data-read="${x.c.k}" data-q="${esc(low)}">${esc(x.c.t)}<small>${snip(x.t, x.k, low.length)}</small></button>`).join('')}` : '') + (e.length ? `<h3>Behind the books</h3>${e.slice(0, 30).map(x => `<button class="hit" data-to="x-${x.e.id}">${esc(x.e.k === 'chapter' ? 'Behind ' + BY[x.e.id.slice(2)].t : x.e.t)}<small>${snip(x.t, x.k, low.length)}</small></button>`).join('')}` : '') || `<p>Nothing matches “${esc(q)}”. Try a name, a place or a few words you remember.</p>`; }, 220); });

/* ---------- Earth and Mars up close ---------- */
const globe = $('#globe'), dock = $('.dock'), PL = [['new-york', 40.7, -74], ['vila-verde', -23.5, -46.4], ['veracruz', 19.2, -96.1], ['athens-and-piraeus', 37.9, 23.6], ['the-gulf-crescent-and-the-mediterranean', 25.2, 55.3], ['the-baikal-complex', 53.5, 108], ['xinwei', 22.6, 113.4], ['singapore', 1.3, 103.8], ['the-reef-coast', -18.3, 146], ['sydney', -33.9, 151.2]].map(p => [IK['w-' + p[0]], p[1], p[2]]);
$('#pins').innerHTML = PL.map(p => `<button class="pin" data-to="x-${p[0].id}">${esc(p[0].t.replace(' and the Mediterranean', '').replace(' Complex', ''))}</button>`).join(''); const WO = { earth: ['Earth', 'A hot, flooded world in two halves.', PL.map(p => p[0]).concat(['w-the-orbital-ring', 'w-the-rockaways', 'w-luna-haven', 'w-the-ship'].map(i => IK[i]))], mars: ['Mars', 'A small station under the dust, and older rock beneath it.', ['w-cobalt-basin-station', 'w-the-preserve', 'w-the-chorus'].map(i => IK[i])] }; let world = null;
function showWorld(w) { if (w && w === world) return; dock.scrollTop = 0; world = w; held = null; spinX = spinY = 0; globe.hidden = !w; document.body.classList.toggle('globe', !!w); film.style.visibility = $('#reel').style.visibility = w ? 'hidden' : ''; sky.mode = w ? 'worlds' : 'system'; sky.over = !w; sky.cut(); sky.target = w; sky.shift = w ? (innerWidth > 800 && innerWidth / innerHeight > .9 ? .2 : .3) : 0; if (!w) return sky.free(); $('#sky').style.opacity = 1; $('#pins').hidden = w !== 'earth'; w === 'earth' ? sky.face(14, -50) : sky.free(); const o = WO[w]; dock.innerHTML = `<h2 class="title">${o[0]}</h2><p>${o[1]}</p><ul>${o[2].filter(Boolean).map(e => `<li><button data-to="x-${e.id}">${esc(e.t)}<small>${esc(cap(e.l))}</small></button></li>`).join('')}</ul>`; }

// a world turns under the finger, and runs on a little when it is let go
let held = null, spinX = 0, spinY = 0, turned = false; const deg = () => 57.3 / Math.max(60, sky.project(world).r);
globe.addEventListener('pointerdown', e => { turned = false; if (!world || e.target.closest('.dock')) return; held = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now() }; spinX = spinY = 0; });
addEventListener('pointermove', e => { if (!held || e.pointerId !== held.id || !world) return; if (!turned && Math.hypot(e.clientX - held.x0, e.clientY - held.y0) < 7) return; turned = true; learn('turn'); const now = performance.now(), dt = Math.max(8, now - held.t) / 1000, k = deg(), dx = (e.clientX - held.x) * k, dy = (e.clientY - held.y) * k; sky.turn(dx, dy); spinX += (dx / dt - spinX) * .35; spinY += (dy / dt - spinY) * .35; held.x = e.clientX; held.y = e.clientY; held.t = now; });
const drop = e => { if (!held || e.pointerId !== held.id) return; if (performance.now() - held.t > 90 || calm) spinX = spinY = 0; held = null; }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
globe.addEventListener('click', e => { if (turned) { e.stopPropagation(); e.preventDefault(); turned = false; } }, true);
const spin = dt => { if (held || Math.abs(spinX) + Math.abs(spinY) < .5) return; sky.turn(spinX * dt, spinY * dt); const f = Math.exp(-dt * 2.6); spinX *= f; spinY *= f; };

/* ---------- where you are ---------- */
let here = '', trail = [];
const mark = h => { if (h === here) return; here = h; try { history.replaceState(history.state, '', '#' + h); } catch { } };
const to = h => { trail.push(here); if (trail.length > 60) trail.shift(); here = h; try { history.pushState(null, '', '#' + h); } catch { } route(h); };
const back = () => { const h = trail.pop() ?? (document.body.classList.contains('read') && !/^read/.test(here) ? 'read-' + CH[st.to].k : ''); here = h; try { history.replaceState(null, '', '#' + h); } catch { } route(h); };
function route(h, q) {
  if (hinting) unhint();
  document.title = (h.startsWith('x-') && IK[h.slice(2)] ? (h.startsWith('x-c-') ? 'Behind ' + BY[h.slice(4)].t : IK[h.slice(2)].t) + ' | ' : '') + 'Meridian Resonance';
  const B = document.body.classList, isX = h.startsWith('x-'), isC = h === 'contents', isR = h.startsWith('read-') && BY[h.slice(5)], isW = WO[h];
  if (!isX) { file.classList.remove('on'); B.remove('file', 'solid'); drawMini = null; } if (!isC) { index.classList.remove('on'); B.remove('index'); }
  if (!isX && !isC) { if (!isR) { rd.classList.remove('on'); B.remove('read'); } if (!!isW || world) showWorld(isW ? h : null); }
  $('#back').hidden = !(isX || isC || isW); $('#contents').hidden = isC;
  if (isX) { B.add('file'); openFile(h.slice(2)); } else if (isC) { if (ls.dataset.g !== grp && !find.value) group(grp); index.classList.add('on'); B.add('index'); if (!coarse) find.focus({ preventScroll: true }); } else if (isR) read(isR.i, q); else if (!isW) { if (BY[h]) { if (st.to !== BY[h].i || intro()) go(BY[h].i); } film.focus({ preventScroll: true }); }
}
addEventListener('popstate', () => { const h = location.hash.slice(1); trail.pop(); here = h; route(h); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), b = e.target.closest('button'); if (a) { e.preventDefault(); return to(a.getAttribute('href').slice(1)); } if (!b) return; const d = b.dataset; if (b.classList.contains('wl')) learn('worlds'); if (b.closest('.cast')) learn('faces');
  if (d.to) to(d.to); else if (d.read) { trail.push(here); here = 'read-' + d.read; route(here, d.q); } else if (d.g) { find.value = ''; group(d.g); index.scrollTop = Math.min(index.scrollTop, $('.gr').offsetTop - 60); } else if (d.step) film.scrollTop = clamp(Math.round(P) + +d.step, 0, LAST) * unit();
  else if (d.sec) document.getElementById(d.sec).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  else if ('copy' in d) { const t = $('p', b.closest('figure')).textContent, ok = s => { b.textContent = s; setTimeout(() => b.textContent = 'Copy', 1600); }; try { navigator.clipboard.writeText(t).then(() => ok('Copied'), () => ok('Select the text to copy it')); } catch { ok('Select the text to copy it'); } } else if ('all' in d) { b.textContent = b.closest('figure').classList.toggle('open') ? 'Show less' : 'Show all'; }
  else if (b.id === 'contents') to('contents'); else if (b.id === 'back') back();
  else if (d.do === 'film') to(CH[st.to].k); else if (d.do === 'behind') to('x-c-' + CH[st.to].k); else if (d.do === 'home') { route(''); film.scrollTop = 0; mark(''); } else if (d.do === 'aa') { const f = rd.scrollTop / rd.scrollHeight; rs = (rs + 1) % 4; keep.set('mr-size', rs); document.documentElement.style.setProperty('--rs', RS[rs] + 'px'); rd.scrollTop = f * rd.scrollHeight; secs.ok = 0; }
});
addEventListener('keydown', e => {
  const B = document.body.classList; if (e.key === 'Escape') return B.contains('file') || B.contains('index') || world ? back() : B.contains('read') ? to(CH[st.to].k) : 0;
  if (e.key === '/' && e.target !== find) { e.preventDefault(); return to('contents'); }
  if (world && !B.contains('file') && !B.contains('index') && e.key.startsWith('Arrow') && !e.target.closest('.dock')) { e.preventDefault(); return sky.turn({ ArrowLeft: 15, ArrowRight: -15 }[e.key] || 0, { ArrowUp: 12, ArrowDown: -12 }[e.key] || 0); }
  if (B.contains('file') || B.contains('index') || B.contains('read') || world) return; const k = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]; if (k) { e.preventDefault(); film.scrollTop = clamp(Math.round(P) + k, 0, LAST) * unit(); } else if (e.key === 'Enter' && e.target.id === 'rail' && !intro()) to('read-' + CH[st.to].k);
});
addEventListener('resize', () => { clear(); const i = Math.round(P); film.scrollTop = i * unit(); lastS = -1; castNow.forEach(b => b.remove()); castNow.clear(); });

/* ---------- the loop ---------- */
let prev = 0, vel = 0; const put = (el, x, y) => el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; sky.ms = CH[0].ms; clear(); document.fonts.ready.then(clear);
const glide = (c, t, dt) => { const s = .62, w = 2 / s, x = w * dt, e = 1 / (1 + x + .48 * x * x + .235 * x * x * x), d = c - t, m = (vel + w * d) * dt; vel = (vel - w * m) * e; return t + (d + m) * e; };
function tick(now) {
  const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (!calm) requestAnimationFrame(tick); if (document.hidden) return; const t = now / 1000, B = document.body.classList;
  if (B.contains('file')) { if (drawMini) drawMini(t, st.to, lit); if (!B.contains('read')) return; } if (B.contains('index')) return; if (B.contains('read')) return B.contains('file') ? 0 : readTick(now);
  if (world) { spin(dt); sky.frame(now); if (world === 'earth') $$('.pin').forEach((el, i) => { const q = sky.spot(PL[i][1], PL[i][2]); const far = q.x + (el.w ||= el.offsetWidth) > innerWidth - 6; el.classList.toggle('l', far); el.style.transform = `translate(${q.x}px,${q.y}px) translate(${far ? '-100%' : 0},-50%)`; el.style.opacity = q.on ? 1 : 0; el.style.pointerEvents = q.on ? '' : 'none'; }); return; }
  reel(now, dt); st.f += (st.to - st.f) * (calm ? 1 : 1 - Math.exp(-dt * 8)); drawRail(t, st.f); const goal = CH[st.to].ms; sky.ms = calm ? goal : glide(sky.ms, goal, dt); sky.frame(now);
  const e = sky.project('earth'), m = sky.project('mars'), g = sky.project('mid'), c = CH[st.to]; put($('#le'), e.x, e.y + e.r + 15); put($('#lm'), m.x, m.y + m.r + 15); $('#le').style.setProperty('--r', e.r + 'px'); $('#lm').style.setProperty('--r', m.r + 'px');
  const ax = m.x - e.x, ay = m.y - e.y, L = Math.hypot(ax, ay) || 1, sg = ax >= 0 ? 1 : -1; $('#delay').textContent = c.dark && sky.delay > 21 ? 'No signal' : sky.delay.toFixed(1) + ' min'; { const near = clamp((150 - L) / 90, 0, 1), o = 24 + near * (e.r + 16); put($('#delay'), g.x + (near ? -near * 46 : ay / L * 24 * sg), g.y - Math.abs(ax) / L * o - 2 - near * 8); }
}
if (calm) setInterval(() => tick(performance.now()), 120);
const h0 = location.hash.slice(1); if (BY[h0]) go(BY[h0].i, true); else if (h0.startsWith('read-') && BY[h0.slice(5)]) go(BY[h0.slice(5)].i, true); here = h0; requestAnimationFrame(tick); if (h0 && !BY[h0]) route(h0);
window.__mr = { go, to, back, film, rd, st, sky, get P() { return P; } };
}
