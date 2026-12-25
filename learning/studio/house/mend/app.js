{
const $ = id => document.getElementById(id), game = window.PUZZLES, holes = game.holes, KEY = 'mend-the-picture';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let saved = { cells: {}, mended: [], sound: true };
try { saved = { ...saved, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage is optional */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage is optional */ } };
const mended = h => saved.mended.includes(h.id);

// ---- Sound: a soft pluck, higher towards the top of the grid
let audio;
function pluck(step, wait = 0) {
  if (!saved.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    const t = audio.currentTime + wait, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'triangle'; o.frequency.value = 262 * 2 ** ([0, 2, 4, 7, 9][step % 5] / 12 + Math.floor(step / 5));
    g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .4);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .45);
  } catch { /* no sound on this device */ }
}

// ---- The big picture
let flight;
function showScene(fresh) {
  $('puzzle').hidden = true; $('scene').hidden = false;
  const all = holes.every(mended), next = holes.find(h => !mended(h));
  $('title').textContent = game.title;
  $('goal').textContent = all ? game.ending : saved.mended.length ? `${holes.length - saved.mended.length} ${holes.length - saved.mended.length === 1 ? 'hole' : 'holes'} to go. The glowing one is a good next step, or pick any.` : game.goal + ' Tap the glowing hole to start.';
  $('again').hidden = !all;
  drawScene($('picture'), holes, h => mended(h) && h !== fresh);
  $('holes').replaceChildren(...holes.map(h => {
    const b = document.createElement('button'), n = h.rows.length;
    b.className = 'hole' + (mended(h) ? ' mended' : h === next ? ' next' : ''); b.id = 'hole-' + h.id;
    b.style.cssText = `left:${h.at[0] / W * 100}%;top:${h.at[1] / H * 100}%;width:${n / W * 100}%;height:${n / H * 100}%`;
    b.textContent = '?'; b.setAttribute('aria-label', mended(h) ? `${h.name} Mended. Look at it again` : `Mend this hole, ${n} by ${n} squares`);
    b.addEventListener('click', () => openHole(h)); return b;
  }));
  $('pieces').replaceChildren(...holes.filter(h => mended(h) && h !== fresh).map(h => drawPiece(h)));
  $('cloth').classList.toggle('alive', all);
  if (fresh) sewIn(fresh);
  clearInterval(flight); $('flyer').style.display = all ? 'none' : '';
  if (!all) { fly(); if (!calm) flight = setInterval(fly, 3200); }
  scrollTo(0, 0);
}
function fly() {
  const left = holes.filter(h => !mended(h)), h = left[Math.floor(Math.random() * left.length)], n = h.rows.length;
  $('flyer').style.left = (h.at[0] + (calm ? n - 2 : Math.random() * n - 1)) / W * 100 + '%';
  $('flyer').style.top = (h.at[1] + (calm ? n - 1 : Math.random() * n - 1)) / H * 100 + '%';
}
function sewIn(h) {
  const c = $('picture').getContext('2d'), n = h.rows.length; let k = 0;
  const some = () => { for (let j = 0; j < (calm ? n * n : Math.ceil(n * n / 45)) && k < n * n; j++, k++) { const y = Math.floor(k / n), x = y % 2 ? n - 1 - k % n : k % n; c.fillStyle = '#5e1741'; c.fillRect((h.at[0] + x) * S, (h.at[1] + y) * S, S, S); drawStitch(c, h.at[0] + x, h.at[1] + y, patchColor(h, x, y)); } if (k < n * n) return requestAnimationFrame(some); const p = drawPiece(h); $('pieces').append(p); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = '#5e1741'; c.fillRect((h.at[0] + x) * S, (h.at[1] + y) * S, S, S); drawStitch(c, h.at[0] + x, h.at[1] + y, threadAt(h.at[0] + x, h.at[1] + y)); } };
  some();
}

// ---- One hole
let hole, n, solution, cells, past, tool, help, cellEls, clueEls, solved;
const looseText = () => { $('say').style.minHeight = $('say-title').style.minHeight = ''; };
addEventListener('resize', looseText);
function openHole(h) {
  looseText();
  hole = h; n = h.rows.length; solution = Logic.solutionOf(h.rows); past = []; tool = 1; help = null; solved = mended(h);
  cells = solved ? [...solution] : saved.cells[h.id]?.length === n * n ? [...saved.cells[h.id]] : Array(n * n).fill(0);
  clearInterval(flight); $('scene').hidden = true; $('puzzle').hidden = false; $('puzzle').style.setProperty('--thread', h.thread);
  const grid = $('grid'); grid.className = ''; grid.style.gridTemplateColumns = `minmax(2.4em,auto) repeat(${n},minmax(0,1fr))`;
  clueEls = {}; cellEls = [];
  const clue = name => { const d = document.createElement('div'), list = Logic.clueOf(name, solution, n); d.className = 'clue ' + (name[0] === 'r' ? 'row' : 'col'); d.append(...list.map(x => { const s = document.createElement('span'); s.textContent = x; return s; })); clueEls[name] = d; return d; };
  const parts = [document.createElement('div'), ...Array.from({ length: n }, (_, c) => clue('c' + c))];
  for (let r = 0; r < n; r++) {
    parts.push(clue('r' + r));
    for (let c = 0; c < n; c++) { const b = document.createElement('button'), i = r * n + c; b.dataset.i = i; b.tabIndex = i ? -1 : 0; b.style.setProperty('--c', solved ? patchColor(h, c, r) : ''); if (!solved) b.style.removeProperty('--c'); cellEls.push(b); parts.push(b); }
  }
  grid.replaceChildren(...parts);
  slideSetup(); paint(); scrollTo(0, 0);
}
function paint() {
  const shown = Logic.withDots(cells, solution, n), glow = new Set(help ? Logic.cellsOf(help.line, n) : []);
  const step = !solved && !help && hole.steps?.find(s => !Logic.cellsOf(s.line, n).every(i => (shown[i] === 1) === !!solution[i] && shown[i]));
  if (step) for (const i of Logic.cellsOf(step.line, n)) glow.add(i);
  cellEls.forEach((b, i) => {
    const r = Math.floor(i / n), c = i % n;
    b.className = 'cell' + (solved ? (cells[i] === 1 || b.style.getPropertyValue('--c') ? ' on' : '') : cells[i] === 1 ? ' on' : cells[i] === 2 ? ' no' : shown[i] === 2 ? ' auto' : '') + (glow.has(i) && !solved ? ' lit' : '') + (help?.kind === 'wrong' && help.cells.includes(i) ? ' snag' : '') + (n > 7 && c === 4 ? ' five-r' : '') + (n > 7 && r === 4 ? ' five-b' : '');
    b.setAttribute('aria-label', `Row ${r + 1}, column ${c + 1}, ${['blank', 'stitched', 'left empty'][shown[i]]}`);
  });
  for (const name in clueEls) { clueEls[name].classList.toggle('done', Logic.lineDone(name, cells, solution, n)); clueEls[name].classList.toggle('lit', !solved && (help?.line === name || step?.line === name)); }
  $('grid').classList.toggle('solved', solved);
  $('tools').hidden = solved; $('sew').hidden = !solved; $('sew').textContent = mended(hole) ? 'Back to the big picture' : 'Sew it in';
  $('undo').disabled = !past.length;
  $('tool-stitch').setAttribute('aria-pressed', tool === 1); $('tool-dot').setAttribute('aria-pressed', tool === 2);
  $('sound').textContent = saved.sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', saved.sound);
  $('slide').hidden = !hole.slide || solved;
  $('hint').textContent = help ? (help.kind === 'wrong' ? 'Unpick it' : 'Do it for me') : 'Help me';
  $('say-title').textContent = solved ? hole.name : hole.steps ? 'The numbers tell you what to stitch' : 'What was here?';
  const p = $('say'); p.textContent = solved ? hole.after : help ? explain(help) : step ? step.text : hole.tip || 'Finish the lines that are still dark.';
  for (const e of [p, $('say-title')]) e.style.minHeight = Math.max(parseFloat(e.style.minHeight) || 0, e.offsetHeight) + 'px'; // both keep the room they have needed, so nothing jumps
}
function explain(h) {
  const line = h.line[0] === 'r' ? 'row' : 'column', clue = h.clue?.join(' and ');
  return {
    wrong: 'One mark is on the wrong square. It is the black one in the glowing row.',
    exact: `Look at the glowing ${line}. ${h.clue?.length > 1 ? `${clue}, with a gap between each,` : clue} takes up all ${n} squares, so there is only one way to do it.`,
    one: `Look at the glowing ${line}. With what is already there, ${clue} can only fit one way.`,
    overlap: `Look at the glowing ${line}. Slide ${clue} as far as it goes each way. Some squares are covered every time, so stitch those.`,
    empty: `Look at the glowing ${line}. ${clue} can't reach some of these squares. Mark them as empty.`,
  }[h.kind];
}
function change(fn) { const before = [...cells]; fn(); if (String(before) !== String(cells)) { past.push(before); help = null; } after(); }
function after() {
  saved.cells[hole.id] = cells; save();
  if (cells.every((v, i) => (v === 1) === !!solution[i])) return finish();
  paint();
}
function finish() {
  solved = true; help = null; stroke = null; paint();
  cellEls.forEach((b, i) => { const x = i % n, y = Math.floor(i / n), go = () => { b.style.setProperty('--c', patchColor(hole, x, y)); b.classList.add('on'); }; calm ? go() : setTimeout(go, 120 + (x + y) * 55); });
  for (let k = 0; k < 8; k++) pluck([0, 2, 4, 5, 7, 9, 10, 12][k], .1 + k * .09);
  $('sew').focus({ preventScroll: true });
}

// Tap or drag. A drag only changes squares that match the one it started on.
let stroke;
const cellFrom = e => { const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cell'); return el ? +el.dataset.i : -1; };
function put(i) { if (i < 0 || cells[i] !== stroke.from || stroke.seen.has(i)) return; stroke.seen.add(i); cells[i] = stroke.to; if (stroke.to === 1) pluck(n - 1 - Math.floor(i / n) + i % n % 3); paint(); }
$('grid').addEventListener('pointerdown', e => {
  const i = cellFrom(e); if (i < 0 || solved || e.button > 0) return;
  e.preventDefault(); cellEls[i].focus({ preventScroll: true });
  help = null; past.push([...cells]); stroke = { from: cells[i], to: cells[i] === tool ? 0 : tool, seen: new Set(), last: i }; put(i);
});
addEventListener('pointermove', e => {
  if (!stroke) return; const i = cellFrom(e); if (i < 0 || i === stroke.last) return;
  // Fill in squares a fast drag skipped over
  const [x0, y0, x1, y1] = [stroke.last % n, Math.floor(stroke.last / n), i % n, Math.floor(i / n)], steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let k = 1; k <= steps; k++) put(Math.round(y0 + (y1 - y0) * k / steps) * n + Math.round(x0 + (x1 - x0) * k / steps));
  stroke.last = i;
});
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { if (stroke) { stroke = null; after(); } });
$('grid').addEventListener('click', e => { const i = +e.target.dataset.i; if (e.detail === 0 && i >= 0 && !solved) change(() => { cells[i] = cells[i] === tool ? 0 : tool; pluck(i % 5); }); });
$('grid').addEventListener('keydown', e => {
  const move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key], i = +e.target.dataset.i; if (!move || !(i >= 0)) return;
  e.preventDefault(); const to = i + move; if (to < 0 || to >= n * n || (Math.abs(move) === 1 && Math.floor(to / n) !== Math.floor(i / n))) return;
  cellEls[i].tabIndex = -1; cellEls[to].tabIndex = 0; cellEls[to].focus();
});

// ---- The sliding run
let visited;
function slideSetup() { if (!hole.slide) return; visited = new Set(); const { run, of } = hole.slide, s = $('slide-input'); s.max = of - run; s.value = 1; $('slide-cells').innerHTML = '<i></i>'.repeat(of); slideDraw(); }
function slideDraw() {
  const { run, of, found } = hole.slide, at = +$('slide-input').value; visited.add(at);
  const ends = visited.has(0) && visited.has(of - run);
  [...$('slide-cells').children].forEach((el, i) => el.className = ends && i >= of - run && i < run ? 'always' : i >= at && i < at + run ? 'on' : '');
  $('slide-say').textContent = ends ? found : '';
}
$('slide-input').addEventListener('input', slideDraw);

// ---- Buttons
$('tool-stitch').addEventListener('click', () => { tool = 1; paint(); });
$('tool-dot').addEventListener('click', () => { tool = 2; paint(); });
$('undo').addEventListener('click', () => { if (past.length) { cells = past.pop(); help = null; after(); } });
$('hint').addEventListener('click', () => {
  if (!help) { help = Logic.hint(cells, solution, n); return paint(); }
  const h = help; change(() => { if (h.kind === 'wrong') for (const i of h.cells) cells[i] = 0; else for (const [i, v] of h.set) cells[i] = v; });
});
$('sound').addEventListener('click', () => { saved.sound = !saved.sound; save(); paint(); });
$('back').addEventListener('click', () => leave());
$('sew').addEventListener('click', () => leave());
function leave() { const fresh = solved && !mended(hole) ? hole : null; if (fresh) { saved.mended.push(hole.id); delete saved.cells[hole.id]; save(); } showScene(fresh); $('hole-' + (holes.find(h => !mended(h)) || hole).id).focus({ preventScroll: true }); }
$('again').addEventListener('click', () => { saved.mended = []; saved.cells = {}; save(); showScene(); });
// Inside the studio, window.STUDIO_HOME says where the way out leads
if (window.STUDIO_HOME) { $('home').href = window.STUDIO_HOME; $('home').hidden = false; }
showScene();
}
