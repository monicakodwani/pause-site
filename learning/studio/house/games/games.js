// Each game draws a scene once, then moves the pieces when the state changes.
// scene(round) returns the drawing. play(api) sets up taps and returns a function that shows a state.
const at = (el, x, y, more = '') => { el.style.transform = `translate(${x}px,${y}px) ${more}`; };
const piece = (id, label, body, cls = '') => `<g id="${id}" class="tap ${cls}" role="button" tabindex="0" aria-label="${label}">${body}</g>`;
const GAMES = {};

GAMES.party = {
  // Wall, stripes, floor, under the table, chair, cushion. Each made-up dinner gets one of these rooms
  looks: [['#7a1f3d', '#8d2a4b', '#3f0f24', '#4d1229', '#c2416b', '#e0648c'], ['#0f5f63', '#17737a', '#06343a', '#084048', '#e07a2f', '#f7a04b'], ['#3a2a86', '#4a38a0', '#1d1450', '#241a5e', '#2fa39a', '#52c9bb'], ['#8a5a12', '#9f6c1c', '#4a2d06', '#573508', '#3f4fb5', '#6878dc'], ['#2f5f3a', '#3b7348', '#15331d', '#1a3d24', '#a8408f', '#cf66b4']],
  spot: (r, i) => { const c = r.columns, gap = Math.min(96, 300 / c), x = 200 + (i % c - (c - 1) / 2) * gap; return [x, i < c ? 128 : 246]; },
  scene(r, g) {
    const w = Math.min(96, 300 / r.columns) * r.columns + 14, k = r.guests.length, [wall, stripe, floor, shade, chair, seat] = this.looks[r.look || 0];
    return `<rect width="400" height="360" fill="${wall}"/>${times(9, i => `<path d="M${22 + i * 45} 0v290" stroke="${stripe}" stroke-width="12"/>`)}<rect y="290" width="400" height="70" fill="${floor}"/>
    <g transform="translate(200 0)"><path d="M-46 0H46V84H-46z" fill="#c9b8a8"/><path d="M-54 0H54V14H-54z" fill="#fff3e0"/><path d="M-30 84V44a30 24 0 0 1 60 0V84z" fill="#2a0c18"/><g class="flame"><path d="M-17 84C-24 62-6 60-8 40 8 50 6 58 10 62 14 58 13 54 13 52 24 68 20 78 16 84z" fill="#ff7a1c"/><path d="M-7 84C-12 72 0 68 0 58 9 68 10 78 6 84z" fill="#ffd23f"/></g></g>
    <g><rect x="0" y="120" width="22" height="116" fill="#fff3e0"/><rect x="0" y="126" width="16" height="104" fill="#23307d"/><circle cx="7" cy="148" r="5" fill="#ffe08a"/><path d="M0 178H16" stroke="#fff3e0" stroke-width="4"/></g>
    <g><path d="M376 112H400V250H376z" fill="#fff3e0"/><path d="M382 118H400V250H382z" fill="#1f7a6b"/><circle cx="387" cy="190" r="3" fill="#ffd23f"/></g>
    <ellipse cx="200" cy="206" rx="${w / 2 + 14}" ry="46" fill="${shade}"/><rect x="${200 - w / 2}" y="152" width="${w}" height="70" rx="26" fill="#fff3e0"/><path d="M${200 - w / 2} 186v10a26 26 0 0 0 26 26H${200 + w / 2 - 26}a26 26 0 0 0 26-26v-10a26 26 0 0 1-26 22H${200 - w / 2 + 26}a26 26 0 0 1-26-22z" fill="#e6cdb8"/>
    ${times(r.columns, i => { const [x] = this.spot(r, i); return `<ellipse cx="${x}" cy="168" rx="13" ry="5" fill="#fff"/><ellipse cx="${x}" cy="168" rx="8" ry="3" fill="#ff7a4d"/><ellipse cx="${x}" cy="201" rx="13" ry="5" fill="#fff"/><ellipse cx="${x}" cy="201" rx="8" ry="3" fill="#ff7a4d"/>`; })}
    <path d="M197 172h6v14h-6z" fill="#fff"/><path d="M200 162c5 5 3 10 0 10s-5-5 0-10z" fill="#ffb02e"/><path d="M190 186h20v4h-20z" fill="#ffb02e"/>
    ${times(r.columns * 2, i => { const [x, y] = this.spot(r, i); return `<g transform="translate(${x} ${y})">${piece('chair' + i, 'Chair', `<rect x="-23" y="-25" width="46" height="50" rx="12" fill="${chair}"/><rect x="-17" y="-19" width="34" height="38" rx="8" fill="${seat}"/>`)}</g>`; })}
    ${r.guests.map((w, i) => piece('guest' + i, g.names[w], `<circle r="25" fill="#0000"/><circle class="ring" r="25"/><g class="idle" style="animation-delay:-${i * .37}s"><g class="act">${guest(w)}</g></g>`, 'glide')).join('')}
    <g font-size="12" font-weight="800" fill="#fff" text-anchor="middle"><text x="4" y="112" text-anchor="start">window</text><text x="396" y="104" text-anchor="end">door</text></g>
    ${r.fib ? `<g id="thief" class="glide"><g class="idle"><g class="act"><g transform="scale(.72)">${GAMES.magpie.bird}<path d="M4 16V28M14 16V28" stroke="#5a5f7a" stroke-width="3"/><path d="M46-14 70-20 74-2 50 4z" fill="#fff6df"/><path d="M52-10 66-13M53-4 64-7" stroke="#a3401c" stroke-width="2"/></g></g></g></g>` : ''}
    ${r.fresh ? '<g id="dark"><rect width="400" height="360" fill="#07030f"/><g id="glow"></g></g>' : ''}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, k = r.guests.length; let held = null, ticked = 0;
    FX.ambient(['ember', 9]);
    const speak = (w, text) => { const s = api.state, chair = s.seats.indexOf(w), [x, y] = chair < 0 ? [200 + (r.guests.indexOf(w) - (k - 1) / 2) * Math.min(62, 384 / k), 328] : this.spot(r, chair); FX.bubble(x, y - 24, text); };
    const list = document.createElement('ol'); list.className = 'clues'; list.innerHTML = r.clues.map((_, i) => `<li id="note${i}"></li>`).join(''); r.clues.forEach((c, i) => { list.children[i].textContent = c.text; }); api.extra.append(list);
    if (r.fib) { // a note can be marked as the fib, just to help you think
      list.classList.add('fib'); at($('thief'), 92, 62); later(() => { FX.bubble(96, 44, 'I improved one note.', 2600); FX.once($('thief').querySelector('.act'), 'hop'); }, 700);
      r.clues.forEach((_, i) => { const li = list.children[i]; li.tabIndex = 0; li.setAttribute('role', 'button'); api.tap('note' + i, () => { api.sound(3); api.go({ ...api.state, fib: api.state.fib === i ? null : i }); }); });
    }
    // The guest book: what happened after dinner between two guests who sat side by side
    const book = r.fresh && document.createElement('details'), seen = () => api.memory.evenings ||= [], evenings = g.dinners?.evenings;
    const write = () => { const n = seen().length; book.hidden = !n; book.innerHTML = '<summary></summary>'; book.firstChild.textContent = `Guest book: ${n} of ${Object.keys(evenings).length} evenings`; for (const e of [...seen()].reverse()) { const p = document.createElement('p'); p.textContent = evenings[e]; book.append(p); } };
    if (book) { api.extra.append(book); write(); }
    const evening = s => { // someone new in the book if possible
      const pairs = s.seats.flatMap((w, i) => i % r.columns < r.columns - 1 ? [[w, s.seats[i + 1]].sort()] : []), pair = pairs.find(p => !seen().includes(p.join('+'))) || api.any(pairs), key = pair.join('+');
      if (!seen().includes(key)) { seen().push(key); api.keep(); } write();
      api.result = (r.fib ? `Note ${r.clues.findIndex(c => !Rules.party.clue(s, r, c)) + 1} was the fib. ` : '') + evenings[key];
      later(() => { for (const w of pair) { const [x, y] = this.spot(r, s.seats.indexOf(w)); FX.once($('guest' + r.guests.indexOf(w)).querySelector('.act'), 'jelly', 700); FX.burst('note', 5, x, y - 26); } speak(pair[0], api.any(g.voice[pair[0]])); }, 1900);
      if (r.fib) { at($('thief'), 470, -40); }
    };
    // Once in a made-up dinner the lights go out, and all you see is eyes
    let lights = !r.fresh || FX.calm; const blackout = s => {
      lights = true; if (Rules.party.won(api.state, r)) return; $('glow').innerHTML = s.seats.map((w, i) => { if (!w) return ''; const [x, y] = this.spot(r, i); return `<g transform="translate(${x} ${y - 2})"><circle cx="-7" r="5.5" fill="#ffe08a"/><circle cx="7" r="5.5" fill="#ffe08a"/><circle cx="-7" r="2.4"/><circle cx="7" r="2.4"/></g>`; }).join('');
      FX.once($('dark'), 'dark', 2300); api.sound(-5); later(() => FX.bubble(200, 104, api.any(g.dark), 1500), 450);
    };
    const show = s => {
      r.guests.forEach((w, i) => { const chair = s.seats.indexOf(w), [x, y] = chair < 0 ? [200 + (i - (k - 1) / 2) * Math.min(62, 384 / k), 328] : this.spot(r, chair), el = $('guest' + i); at(el, x, y, held === w ? 'scale(1.18)' : ''); el.classList.toggle('held', held === w); el.setAttribute('aria-label', g.names[w] + (chair < 0 ? ', standing' : `, in chair ${chair + 1}`)); });
      s.seats.forEach((w, i) => $('chair' + i).setAttribute('aria-label', `Chair ${i + 1}: ${i < r.columns ? 'fire side' : 'other side'}${i % r.columns === 0 ? ', window end' : i % r.columns === r.columns - 1 ? ', door end' : ''}`));
      r.clues.forEach((c, i) => { const ok = Rules.party.clue(s, r, c); list.children[i].className = (ok ? 'yes' : ok === false ? 'no' : '') + (s.fib === i ? ' sus' : ''); if (r.fib) list.children[i].setAttribute('aria-pressed', s.fib === i); }); list.classList.toggle('told', !!r.fib && Rules.party.won(s, r));
    };
    const sit = i => { if (!held) return api.say('Tap a guest first, then a chair.'); const w = held; held = null; api.sound(i); api.go(Rules.party.seat(api.state, w, i)); };
    r.guests.forEach((w, i) => api.tap('guest' + i, () => { const chair = api.state.seats.indexOf(w); if (held && held !== w && chair >= 0) return sit(chair); if (held === w && chair >= 0) { held = null; return api.go(Rules.party.seat(api.state, w, chair)); } held = held === w ? null : w; api.sound(6); show(api.state); if (held) { FX.once($('guest' + i).querySelector('.act'), 'hop'); speak(w, api.any(g.voice[w])); } }));
    for (let i = 0; i < r.columns * 2; i++) api.tap('chair' + i, () => sit(i));
    return (s, how) => {
      if (how !== 'say') held = null; show(s); if (how) return;
      const now = r.clues.filter(c => Rules.party.clue(s, r, c)).length; if (now > ticked) { api.sound(9); r.guests.forEach((w, i) => { if (s.seats.includes(w)) FX.once($('guest' + i).querySelector('.act'), 'nod'); }); } ticked = now;
      const full = s.seats.filter(Boolean).length; if (!lights && full === r.columns + 1) later(() => blackout(s), 500);
      if (Rules.party.won(s, r)) { if (r.fresh) evening(s); FX.bubble(200, 104, g.cheers, r.fresh ? 1700 : 4000); r.guests.forEach((_, i) => later(() => FX.once($('guest' + i).querySelector('.act'), 'hop', 700), i * 90)); FX.burst('confetti', 70, 200, 150); FX.burst('ember', 30); }
    };
  },
};

GAMES.river = {
  bank: (side, k) => [side ? 318 + (k % 2) * 48 : 34 + (k % 2) * 48, 196 + Math.floor(k / 2) * 54],
  scene(r) {
    return `<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#3b1c6b"/><stop offset=".6" stop-color="#d1477e"/><stop offset="1" stop-color="#ff9e5e"/></linearGradient><rect width="400" height="170" fill="url(#dusk)"/>
    <circle cx="262" cy="112" r="34" fill="#ffe08a"/>${times(14, i => `<circle cx="${rnd(i) * 400}" cy="${rnd(i + 30) * 60}" r="${1 + rnd(i + 9)}" fill="#ffe9c4"/>`)}
    <path d="M0 150C60 100 110 130 160 146S260 120 310 142 380 116 400 126V180H0z" fill="#5a2470"/><path d="M0 156H400V360H0z" fill="#234a9c"/><g class="waves">
    ${times(16, i => `<path d="M${120 + rnd(i) * 150} ${172 + i * 11.5}h${14 + rnd(i + 5) * 26}" stroke="${i < 4 ? '#ffb36b' : '#4b78cf'}" stroke-width="4" stroke-linecap="round"/>`)}</g><path d="M246 160h32l-4 5h-24zM250 171h24l-3 5h-18zM253 182h18l-2 4h-14z" fill="#ffd98a" class="glimmer"/>
    <path d="M0 158H104C122 200 100 240 116 290S112 340 118 360H0z" fill="#2f8f68"/><path d="M0 158H104C108 168 110 176 109 186 80 172 30 178 0 172z" fill="#46b07f"/>
    <path d="M400 158H296C278 200 300 240 284 290S288 340 282 360H400z" fill="#2f8f68"/><path d="M400 158H296C292 168 290 176 291 186 320 172 370 178 400 172z" fill="#46b07f"/>
    <path d="M14 158v-46h8v46zM378 158V96h8v62z" fill="#2a1142"/><circle cx="18" cy="98" r="24" fill="#164a45"/><circle cx="382" cy="84" r="27" fill="#164a45"/><circle cx="372" cy="100" r="17" fill="#1d5f52"/>
    ${piece('boat', 'Row across', `<g class="bob"><path d="M-52-6H52C46 20 34 26 22 26H-22C-34 26-46 20-52-6z" fill="#7d2c18"/><path d="M-52-6H52L49 4H-49z" fill="#c25a2b"/>${r.rower ? '<g><path d="M-9-10C-9-26 9-26 9-10V-4H-9z" fill="#ffd23f"/><circle cy="-27" r="9" fill="#d99a72"/><path d="M-16-31H16L8-35C6-43-6-43-8-35z" fill="#2a1142"/></g>' : ''}<path d="M34-18 62 26" stroke="#ffe3a9" stroke-width="4" stroke-linecap="round" class="oar"/></g>`, 'glide')}
    ${r.who.map((w, i) => piece('who' + i, w, `<circle r="24" fill="#0000"/><g class="idle" style="animation-delay:-${i * .5}s"><g class="act">${guest(w)}</g></g>`, 'glide')).join('')}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.river; let aboard = [], busy = false;
    FX.ambient(['firefly', 3], ['star', .12]);
    const where = i => { const t = $('who' + i).style.transform.match(/-?[\d.]+/g).map(Number); return t; };
    const row = document.createElement('button'); row.id = 'row'; row.className = 'go'; api.extra.append(row);
    const rule = document.createElement('p'); rule.className = 'rule'; rule.textContent = r.rule; api.extra.append(rule);
    const show = (s, boat = s.boat) => {
      const bx = boat ? 232 : 168; at($('boat'), bx, 262); const count = [0, 0];
      r.who.forEach((w, i) => { const el = $('who' + i), seat = aboard.indexOf(i); if (seat >= 0) at(el, bx + (r.rower ? 28 : seat ? 21 : -21), 242, 'scale(.85)'); else at(el, ...this.bank(s.at[i], count[s.at[i]])); count[s.at[i]]++; el.setAttribute('aria-label', `${w}, ${seat >= 0 ? 'in the boat' : s.at[i] ? 'far bank' : 'home bank'}`); });
      row.textContent = s.boat ? '← Row back' : 'Row across →'; row.disabled = busy || (!r.rower && !aboard.length);
    };
    const go = () => {
      if (busy) return; const s = api.state; if (!r.rower && !aboard.length) return api.say('Somebody has to row. Tap one or two passengers.');
      const to = R.row(s, r, aboard), bad = R.trouble(r, to.at, to.boat);
      if (bad) { r.who.forEach((w, i) => { if (to.at[i] === bad.side && (w === bad.a || w === bad.b)) api.shake('who' + i); }); api.sound(-6); { // the hungry one lunges at its supper
        const home = i => to.at[i] === bad.side && s.at[i] === to.at[i], a = r.who.findIndex((w, i) => w === bad.a && home(i)), b = r.who.findIndex((w, i) => w === bad.b && home(i));
        if (a >= 0 && b >= 0) { const [x, y] = where(a), [u, v] = where(b), el = $('who' + a); if (!FX.calm) { el.style.transform = `translate(${x + (u - x) * .6}px,${y + (v - y) * .6}px) scale(1.35)`; later(() => show(api.state), 420); } FX.bubble(u, v - 22, bad.b === 'corn' ? 'Crunch?' : 'EEK!', 1500); } } return api.say(r.outnumber ? `Stop! That would leave more cats than mice on the ${bad.side ? 'far' : 'home'} bank.` : `Stop! With you gone, the ${bad.a} would eat the ${bad.b}.`); }
      busy = true; show(s, to.boat); api.sound(2); FX.burst('splash', 16, s.boat ? 260 : 140, 282); FX.burst('ring', 2, 200, 288); for (const o of [1, 2, 3]) later(() => FX.burst('splash', 5, (s.boat ? 232 : 168) + (s.boat ? -1 : 1) * o * 16 + 40, 286), o * 150); later(() => { busy = false; aboard = []; api.go(to); }, api.calm ? 0 : 620);
    };
    r.who.forEach((w, i) => api.tap('who' + i, () => {
      if (busy) return; const s = api.state;
      if (aboard.includes(i)) aboard = aboard.filter(x => x !== i); else if (s.at[i] !== s.boat) return api.say('The boat is on the other side.'); else if (aboard.length >= r.seats) { if (r.seats === 1) aboard = [i]; else return api.say('The boat only holds two.'); } else aboard.push(i);
      api.sound(4); show(s); FX.once($('who' + i).querySelector('.act'), 'hop'); if (aboard.includes(i)) { const [x, y] = where(i); FX.bubble(x, y - 20, api.any(g.voice[r.who[i]]), 1500); }
    }));
    api.tap('boat', go); row.addEventListener('click', go);
    return (s, how) => { if (how !== 'say') aboard = []; show(s); if (!how && R.won(s)) { r.who.forEach((_, i) => later(() => FX.once($('who' + i).querySelector('.act'), 'hop', 700), i * 110)); [[90, 60, '#ffd23f'], [210, 40, '#ff5c9d'], [310, 72, '#3cc6ea'], [150, 90, '#8fd14f'], [260, 50, '#ffb02e']].forEach(([x, y, c], i) => later(() => { FX.firework(x, y, c); api.sound(i - 4); }, 250 + i * 330)); } };
  },
};

GAMES.frogs = {
  pad: (n, i) => { const gap = Math.min(62, 376 / n), k = i - (n - 1) / 2; return [200 + k * gap, 226 - Math.cos(k / n * 3) * 26]; },
  scene(r) {
    const n = r.left + r.right + 1, size = Math.min(1, 42 / 41 * Math.min(62, 376 / n) / 44);
    const frog = c => `<path d="M-19 14C-25 6-20-2-13 0L-8 16zM17 14C21 8 18 2 13 2L8 16z" fill="${c[1]}"/><ellipse cy="5" rx="17" ry="13" fill="${c[0]}"/><ellipse cx="3" cy="9" rx="11" ry="7" fill="${c[2]}"/><circle cx="2" cy="-9" r="7" fill="${c[0]}"/><circle cx="12" cy="-8" r="7" fill="${c[0]}"/><circle cx="4" cy="-10" r="4.6" fill="#fff"/><circle cx="14" cy="-9" r="4.6" fill="#fff"/><circle cx="5.6" cy="-10" r="2.4" fill="#1b1533"/><circle cx="15.6" cy="-9" r="2.4" fill="#1b1533"/><path d="M7 4Q13 6 17 1" stroke="${c[1]}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    return `<rect width="400" height="360" fill="#0b5d5b"/><path d="M0 0H400V96C320 118 260 84 200 98S70 118 0 92z" fill="#0f7f63"/>
    ${times(26, i => { const x = rnd(i) * 400, h = 40 + rnd(i + 3) * 60; return `<path d="M${x} 104q${rnd(i + 7) * 16 - 8}-${h / 2} ${rnd(i + 2) * 12 - 6}-${h}" stroke="${i % 3 ? '#1ea36f' : '#7bd05a'}" stroke-width="5" fill="none" stroke-linecap="round"/>${i % 5 ? '' : `<rect x="${x - 4}" y="${104 - h - 6}" width="8" height="24" rx="4" fill="#8a4b2a"/>`}`; })}
    ${times(12, i => `<ellipse cx="${rnd(i + 40) * 400}" cy="${130 + rnd(i + 60) * 220}" rx="${16 + rnd(i) * 26}" ry="3" fill="#17817a"/>`)}
    ${[[46, 312, 1], [340, 306, 1.25], [212, 330, .8], [330, 136, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="8" rx="34" ry="11" fill="#1f9d63"/><path d="M-24 0C-20-14-8-8 0 6 8-8 20-14 24 0 14 10-14 10-24 0z" fill="#ff7fae"/><path d="M-13-10C-8-20 0-8 0 6 0-8 8-20 13-10 10 6-10 6-13-10z" fill="#ffc2d8"/><circle cy="-1" r="4" fill="#ffd23f"/></g>`).join('')}
    ${times(n, i => { const [x, y] = this.pad(n, i); return `<g transform="translate(${x} ${y + 13}) scale(${size})"><ellipse cy="5" rx="25" ry="11" fill="#083f42"/><ellipse rx="25" ry="11" fill="${i < r.left ? '#8fd14f' : i > r.left ? '#8fd14f' : '#c6ec74'}"/><path d="M0 0 22-7 25 1z" fill="#0b5d5b"/></g>`; })}
    ${times(n, i => i === r.left ? '' : piece('frog' + i, 'Frog', `<g class="leap"><g transform="scale(${i < r.left ? size : -size} ${size})"><circle r="24" fill="#0000"/><g class="croak" style="animation-delay:-${i * .7}s">${frog(i < r.left ? ['#ff8c1a', '#c25a00', '#ffd9a0'] : ['#ff5c9d', '#b3245c', '#ffd1e2'])}</g></g></g>`, 'glide'))}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, n = r.left + r.right + 1; FX.ambient(['firefly', 4], ['ring', .8, () => [Math.random() * 400, 130 + Math.random() * 220]]);
    let who = Array.from({ length: n }, (_, i) => i === r.left ? null : 'frog' + i), before = null;
    for (const id of who) if (id) api.tap(id, () => { const i = who.indexOf(id), s = api.state, t = Rules.frogs.target(s, i); if (t < 0) { api.shake(id); api.sound(-7); const [x, y] = this.pad(n, i); FX.bubble(x, y - 18, api.any(g.voice.no), 1500); return api.say('That one is stuck for now. Frogs only go forwards.'); } api.sound(i); api.go(Rules.frogs.hop(s, i)); });
    return (s, how) => {
      if (before && String(before) !== String(s.row)) { // follow each frog: order within a color never changes
        const was = [1, -1].map(d => who.filter((id, i) => before[i] === d)), take = { 1: 0, '-1': 0 };
        who = s.row.map(d => d ? was[d === 1 ? 0 : 1][take[d]++] : null);
      }
      if (!before) { const ids = { 1: who.filter((id, i) => id && i < r.left), '-1': who.filter((id, i) => id && i > r.left) }, take = { 1: 0, '-1': 0 }; who = s.row.map(d => d ? ids[d][take[d]++] : null); }
      who.forEach((id, i) => { if (!id) return; const el = $(id), [x, y] = this.pad(n, i), moved = before && el.dataset.i !== String(i); at(el, x, y); el.dataset.i = i; el.setAttribute('aria-label', `${s.row[i] > 0 ? 'Orange' : 'Pink'} frog on pad ${i + 1}`); if (moved && !api.calm) { const g = el.querySelector('.leap'); g.style.animation = 'none'; g.getBoundingClientRect(); g.style.animation = 'leap .45s'; later(() => { FX.burst('splash', 9, x, y + 16); FX.burst('ring', 1, x, y + 17); }, 400); } });
      before = s.row;
      if (!how && Rules.frogs.won(s, r)) { who.forEach((id, i) => { if (!id) return; const [x, y] = this.pad(n, i); for (const beat of [0, 1, 2]) later(() => { FX.once($(id).querySelector('.leap'), 'leap', 450); FX.burst('note', 1, x, y - 20); }, 500 + beat * 620 + i * 80); }); later(() => FX.bubble(200, 180, g.voice.won[0], 3000), 700); }
    };
  },
};

GAMES.potions = {
  layout(r) { const top = Math.max(...r.sizes), unit = 150 / top; return r.sizes.map((size, i) => ({ x: 200 + (i - (r.sizes.length - 1) / 2) * (r.sizes.length > 2 ? 104 : 96), h: size * unit, unit, w: 58 })); },
  scene(r) {
    const colors = ['#ff5c9d', '#ffb02e', '#8f6bff'], B = 284;
    return `<rect width="400" height="360" fill="#143a52"/><path d="M0 22H400V34H0z" fill="#c25a2b"/><path d="M0 34H400V40H0z" fill="#7d2c18"/>
    ${times(9, i => { const x = 26 + i * 43, c = ['#ff5c9d', '#3cc6ea', '#8fd14f', '#ffd23f', '#a98bff'][i % 5]; return i % 3 === 1 ? `<path d="M${x - 9} 22V6h18v16z" fill="${c}"/><path d="M${x - 5} 0h10v7h-10z" fill="#fff3e0"/>` : `<circle cx="${x}" cy="11" r="11" fill="${c}"/><path d="M${x - 3}-6h6v8h-6z" fill="#fff3e0"/>`; })}
    ${times(5, i => `<path d="M${52 + i * 74} 40v${18 + rnd(i) * 16}" stroke="#7d2c18" stroke-width="2"/><path d="M${52 + i * 74} ${56 + rnd(i) * 16}c-14 4-12 26 0 34 12-8 14-30 0-34z" fill="${i % 2 ? '#1f9d63' : '#8f4aa8'}"/>`)}
    <g id="witch" class="glide"><g class="idle"><g class="act"><path d="M-34 70C-34 30-20 22 0 22S34 30 34 70z" fill="#5b2a86"/><path d="M-24-4C-34 20-30 36-22 40L-14 4zM24-4C34 20 30 36 22 40L14 4z" fill="#ff8c1a"/><ellipse cy="4" rx="20" ry="22" fill="#b9e08c"/><circle cx="-8" cy="0" r="6" fill="#fff"/><circle cx="8" cy="0" r="6" fill="#fff"/><g id="witch-eyes"><circle cx="-8" cy="1" r="2.8" fill="#1b1533"/><circle cx="8" cy="1" r="2.8" fill="#1b1533"/></g><path d="M-3 4Q5 14-6 13" fill="#a2cc72"/><path id="witch-mouth" d="M-8 18Q0 15 8 18" stroke="#5d7a34" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cy="-14" rx="35" ry="6.5" fill="#2a1142"/><path d="M-19-15C-10-34-6-50 14-58 8-46 12-34 19-15z" fill="#2a1142"/><path d="M-18-17Q0-10 18-17L16-24Q0-17-15-24z" fill="#ff5c9d"/></g></g></g>
    <path d="M0 ${B}H400V360H0z" fill="#c25a2b"/><path d="M0 ${B}H400V${B + 9}H0z" fill="#ff9a4d"/>${times(4, i => `<path d="M0 ${B + 22 + i * 17}H400" stroke="#a8471c" stroke-width="2"/>`)}
    <path id="stream" fill="none" stroke-width="7" stroke-linecap="round"/>
    ${r.tap ? `${piece('tap', 'Barrel, always full', `<g transform="translate(46 ${B - 44})"><circle class="ring" r="46"/><path d="M-32-34H32C42-12 42 20 32 40H-32C-42 20-42-12-32-34z" fill="#8a4b2a"/><path d="M-37-18H37M-38 24H38" stroke="#ffd23f" stroke-width="5"/><path d="M-10 6H10V14H-10z" fill="#ffe3a9"/><path d="M-4 14H4V22H-4z" fill="#ffe3a9"/><text y="-2" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">barrel</text></g>`)}
    ${piece('out', 'Plant, pour away here', `<g transform="translate(356 ${B - 26})"><circle class="ring" cy="-16" r="44"/><path d="M0-10C-6-40-34-34-34-52-16-54-2-40 0-20 2-46 14-62 32-58 30-38 10-34 0-10z" fill="#4fae4c"/><path d="M0-14V8" stroke="#1d6b34" stroke-width="4"/><path d="M-24-8H24L18 26H-18z" fill="#e0648c"/><path d="M-27-12H27V-2H-27z" fill="#ff8fb1"/><text y="16" text-anchor="middle" font-size="12" font-weight="800" fill="#4d1229">plant</text></g>`)}` : ''}
    ${this.layout(r).map((j, i) => piece('jug' + i, 'Jug', `<g transform="translate(${j.x} ${B})"><g class="lift"><rect class="ring" x="${-j.w / 2 - 8}" y="${-j.h - 22}" width="${j.w + 16}" height="${j.h + 26}" rx="14"/><rect x="${-j.w / 2}" y="${-j.h - 12}" width="${j.w}" height="${j.h + 10}" rx="8" fill="#d7f3fb" opacity=".28"/><clipPath id="in${i}"><rect x="${-j.w / 2 + 3}" y="${-j.h - 5}" width="${j.w - 6}" height="${j.h}" rx="5"/></clipPath><g clip-path="url(#in${i})"><rect class="liquid" id="liquid${i}" x="${-j.w / 2}" y="${-j.h - 5}" width="${j.w}" height="${j.h + 2}" fill="${colors[i]}"/></g><path d="M${-j.w / 2} ${-j.h - 14}V-10a8 8 0 0 0 8 8H${j.w / 2 - 8}a8 8 0 0 0 8-8V${-j.h - 14}" fill="none" stroke="#e9fbff" stroke-width="5" stroke-linecap="round"/><path d="M${-j.w / 2 + 10} ${-j.h}V-22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/></g><text y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" id="amount${i}"></text><text y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#ffe3cf">holds ${r.sizes[i]}</text></g>`)).join('')}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, jugs = r.sizes.map((_, i) => i), L = this.layout(r), colors = ['#ff5c9d', '#ffb02e', '#8f6bff']; let from = null, count = 0;
    FX.ambient(['fizz', 7, () => { const full = jugs.filter(j => api.state.in[j]); if (!full.length) return [-50, -50]; const j = api.any(full); return [L[j].x, 280 - Math.random() * api.state.in[j] * L[j].unit * .6]; }]);
    const witch = (text, ms) => FX.bubble(r.sizes.length > 2 ? 148 : 200, 62, text, ms), look = x => { $('witch-eyes').style.transform = `translate(${Math.max(-3, Math.min(3, (x - 200) / 40))}px,2px)`; };
    at($('witch'), r.sizes.length > 2 ? 148 : 200, 122); later(() => api.state && witch(api.any(g.voice.start)), 500);
    const pourArt = (a, b) => { // a stream of the right color from one place to the other
      const X = w => w === 'tap' ? 46 : w === 'out' ? 356 : L[w].x, top = w => w === 'tap' ? 250 : w === 'out' ? 250 : 284 - L[w].h - 12, s = $('stream'), x1 = X(a), x2 = X(b), y1 = Math.min(top(a), top(b)) - 16;
      s.setAttribute('d', `M${x1} ${top(a)}C${x1} ${y1 - 34} ${x2} ${y1 - 40} ${x2} ${b === 'out' ? 246 : 276}`); s.setAttribute('stroke', b === 'out' ? colors[a] : colors[b]); FX.once(s, 'pour', 620);
      later(() => FX.burst('fizz', 12, x2, b === 'out' ? 246 : 270, '#fff'), 260); look(x2);
      if (b === 'out') FX.once($('out').querySelector('g'), 'gulp', 700); if (a !== 'tap') FX.once($('jug' + a).querySelector('.lift'), x2 > x1 ? 'tipR' : 'tipL', 620);
      if (b === 'out') witch(api.any(g.voice.plant), 1700); else if (++count % 3 === 0) witch(api.any(g.voice.pour), 1700);
    };
    const order = document.createElement('p'); order.className = 'order'; order.textContent = r.order; api.extra.append(order);
    const mark = () => { for (const j of jugs) $('jug' + j).classList.toggle('held', from === j); if (r.tap) $('tap').classList.toggle('held', from === 'tap'); };
    const pick = what => {
      const s = api.state;
      if (from === what) from = null;
      else if (from === null) { if (what === 'out') api.say('Pick a jug first, then pour it on the plant.'); else if (what !== 'tap' && !s.in[what]) api.say(r.tap ? 'That jug is empty. Tap the barrel first to fill it.' : 'That jug is empty.'); else from = what; }
      else if (what === 'tap') from = 'tap';
      else if (from === 'tap' && what === 'out') api.say('The plant has had enough. Fill a jug instead.');
      else { const src = from, to = Rules.potions.pour(s, r, from, what); from = null; mark(); if (String(to.in) === String(s.in)) return api.say('No room in there.'); api.sound(what === 'out' ? -3 : to.in[what]); pourArt(src, what); return api.go(to); }
      api.sound(5); mark();
    };
    jugs.forEach(j => api.tap('jug' + j, () => pick(j))); if (r.tap) { api.tap('tap', () => pick('tap')); api.tap('out', () => pick('out')); }
    return (s, how) => { if (how !== 'say') from = null; mark(); jugs.forEach(j => { $('liquid' + j).style.transform = `translateY(${(r.sizes[j] - s.in[j]) * L[j].unit + (s.in[j] ? 0 : 4)}px)`; $('amount' + j).textContent = `${s.in[j]} in it`; $('jug' + j).setAttribute('aria-label', `Jug that holds ${r.sizes[j]}, with ${s.in[j]} in it`); }); if (!how && Rules.potions.won(s, r)) { $('witch-mouth').setAttribute('d', 'M-9 15Q0 25 9 15'); later(() => { witch(g.voice.won[0], 4000); FX.once($('witch').querySelector('.act'), 'hop', 700); for (const j of jugs) if (s.in[j]) { FX.burst('smoke', 14, L[j].x, 284 - L[j].h, colors[j]); FX.burst('fizz', 24, L[j].x, 284 - L[j].h, '#ffd23f'); } }, 650); } };
  },
};

GAMES.cake = {
  x: i => 72 + i * 128,
  scene(r) {
    const n = r.stands.flat().length, colors = ['#fff3e0', '#ffd23f', '#7ad3c4', '#ff7fae', '#8a4b2a'];
    return `<rect width="400" height="360" fill="#8fdccb"/>${times(10, i => `<path d="M${i * 44} 0h22v270h-22z" fill="#7dd0be"/>`)}<path d="M0 0H400V34${times(10, i => `q-20 26-40 0`)}z" fill="#ff7fae"/><path d="M0 0H400V12H0z" fill="#e0457e"/>
    <g id="baker" class="glide"><g class="idle"><g class="act"><path d="M-30 90C-30 30-18 18 0 18S30 30 30 90z" fill="#fff"/><path d="M-8 24 0 30 8 24V36L0 31-8 36z" fill="#e0245e"/>${guest('bear', 1.05)}<path d="M-17-16H17V-28H-17z" fill="#fff"/><path d="M-19-26C-32-34-22-50-10-45-6-57 10-57 12-45 26-49 30-32 19-26z" fill="#fff"/><path d="M-17-19H17" stroke="#e0e6ee" stroke-width="3"/><path id="baker-sweat" d="M22-8c5 7 4 11 0 11s-5-4 0-11z" fill="#3cc6ea" opacity="0"/></g></g></g>
    <path d="M0 270H400V360H0z" fill="#fff3e0"/><path d="M0 270H400V282H0z" fill="#e0457e"/>${times(9, i => `<circle cx="${22 + i * 45}" cy="322" r="9" fill="#ffd9e6"/>`)}
    ${[0, 1, 2].map(i => piece('stand' + i, 'Stand', `<rect x="${this.x(i) - 62}" y="44" width="124" height="256" fill="#0000"/><g transform="translate(${this.x(i)} 262)"><ellipse cy="28" rx="34" ry="7" fill="#d9b9a0"/><path d="M-7 4H7L16 26H-16z" fill="${i === 2 ? '#c2185b' : '#5b7fa6'}"/><rect x="-58" y="-2" width="116" height="9" rx="4.5" fill="${i === 2 ? '#e0245e' : '#7fa3c9'}"/></g>`)).join('')}
    ${times(n, k => { const s = k + 1, w = 30 + s * 15, c = colors[k]; return `<g id="layer${s}" class="glide layer"><g class="jelly"><rect x="${-w / 2}" y="-29" width="${w}" height="29" rx="6" fill="${c}"/><path d="M${-w / 2} -23a6 6 0 0 1 6-6H${w / 2 - 6}a6 6 0 0 1 6 6v6${times(Math.round(w / 10), () => `q${-w / Math.round(w / 10) / 2} 11 ${-w / Math.round(w / 10)} 0`)}z" fill="${s === 5 ? '#ffb3cc' : '#fff'}"/>${s === 1 ? '<circle cy="-34" r="7" fill="#d7263d"/><path d="M0-40q3-8 9-8" stroke="#1d6b34" stroke-width="2" fill="none"/>' : ''}</g></g>`; })}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.cake; let held = null, count = 0, spot = 136;
    FX.ambient(['sprinkle', 1.6]);
    const baker = x => { spot = x; at($('baker'), x, 150); }, speak = (t, ms) => FX.bubble(spot, 104, t, ms); baker(136); later(() => speak(g.voice.start[0]), 500);
    const show = s => s.on.forEach((p, i) => { p.forEach((size, k) => at($('layer' + size), this.x(i), 260 - k * 29 - (held === i && k === p.length - 1 ? 26 : 0))); $('stand' + i).setAttribute('aria-label', `${['Left', 'Middle', 'Pink'][i]} stand, ${p.length} layers`); });
    for (const i of [0, 1, 2]) api.tap('stand' + i, () => {
      const s = api.state;
      if (held === null) { if (!s.on[i].length) return api.say('Nothing on that stand yet. Pick a layer up first.'); held = i; }
      else if (held === i) held = null;
      else if (!R.can(s, held, i)) { api.shake('layer' + s.on[held].at(-1)); api.sound(-6); baker(i ? 136 + (i - 1) * 128 : 136); speak(g.voice.no[0], 1500); FX.once($('baker').querySelector('.act'), 'hop'); return api.say('Too big! It would squash the smaller layer.'); }
      else { const a = held; held = null; const size = s.on[a].at(-1), y = 260 - s.on[i].length * 29; api.sound(8 - size); api.go(R.move(s, a, i)); $('baker-sweat').style.opacity = 0; baker(i === 2 ? 264 : 136); later(() => { for (const l of [...s.on[i], size]) FX.once($('layer' + l).querySelector('.jelly'), 'jelly', 480); FX.burst('flour', 12, this.x(i), y); }, 380); return; }
      api.sound(4); show(s); if (held !== null) { $('baker-sweat').style.opacity = 1; if (++count % 4 === 1) speak(api.any(g.voice.lift), 1500); }
    });
    return (s, how) => { if (how !== 'say') held = null; show(s); if (!how && R.won(s)) { speak(g.voice.won[0], 4000); FX.burst('confetti', 110, this.x(2), 130); s.on[2].forEach((l, i) => later(() => FX.once($('layer' + l).querySelector('.jelly'), 'jelly', 600), 500 + i * 110)); } };
  },
};

GAMES.pip = {
  place(r, row, k) { const wide = Rules.pip.wide(r), n = r.kind === 'tin' ? wide[0] : wide[row]; return [200 + (k - (n - 1) / 2) * 51, (wide.length === 2 ? 232 : 206) + row * 53]; },
  scene(r) {
    const wide = Rules.pip.wide(r), skins = r.kind === 'tin' ? ['#8fd8ec', '#6fc3e6', '#a5e3d0'] : ['#ff7a4d', '#ffb02e', '#ff5c9d'];
    const fish = i => `<path class="skin" d="M10 0 23-10V10z" fill="${skins[i]}"/><ellipse class="skin" rx="17" ry="10.5" fill="${skins[i]}"/><path d="M-3-9.5Q4 0-3 9.5" stroke="#ffffffa0" stroke-width="2.4" fill="none"/>${eye(-10, -2, 2.4)}`;
    const w = wide[0] * 51 + 14, under = r.kind === 'tin' ? `<rect x="${200 - w / 2}" y="178" width="${w}" height="164" rx="26" fill="#aab6c9"/><rect x="${207 - w / 2}" y="185" width="${w - 14}" height="150" rx="20" fill="#4d5f80"/><path d="M${200 - w / 2 + 24} 178q-30-26-6-34 ${w / 2} -8 ${w - 40} 4 14 12-10 30z" fill="#c8d2e0"/><path d="M${200 - w / 2 + 34} 170q${w / 2 - 34}-16 ${w - 68} 0" stroke="#8b99b0" stroke-width="3" fill="none"/>`
      : r.kind === 'line' ? wide.map((n, row) => `<path d="M8 ${204 + row * 53}Q200 ${214 + row * 53} 392 ${204 + row * 53}" stroke="#ffe3a9" stroke-width="3" fill="none"/>`).join('') : '';
    return `<rect width="400" height="170" fill="#1b2a6b"/><circle cx="330" cy="46" r="25" fill="#ffe08a"/><circle cx="340" cy="40" r="22" fill="#1b2a6b"/>${times(22, i => `<circle cx="${rnd(i + 11) * 400}" cy="${rnd(i + 77) * 130}" r="${.8 + rnd(i) * 1.2}" fill="#dfe6ff"/>`)}
    <path d="M0 138H400V172H0z" fill="#23479c"/>${times(6, i => `<path d="M${rnd(i + 3) * 360} ${146 + i * 4}h26" stroke="#4b78cf" stroke-width="3" stroke-linecap="round"/>`)}
    <path d="M44 160V96M44 104h34" stroke="#5e3420" stroke-width="7" stroke-linecap="round"/><path d="M68 106h20l4 24H64z" fill="#ffd23f"/><path d="M64 130h28v6H64z" fill="#5e3420"/>
    <path d="M0 172H400V360H0z" fill="#8a4b2a"/>${times(4, i => `<path d="M0 ${172 + i * 47}H400" stroke="#6b3519" stroke-width="4"/>`)}<path d="M0 172H400V180H0z" fill="#b5673c"/>
    <g id="pip" class="glide"><path class="tail" d="M38 66C74 66 84 40 70 22" stroke="#4b3f94" stroke-width="13" stroke-linecap="round" fill="none"/><g class="breathe"><path d="M-46 74C-50 24-28 4 0 4S50 24 46 74z" fill="#3f347f"/><g id="pip-head" transform="translate(0 -4) scale(2)">${HEADS.cat}<path id="pip-lids" d="M-13-7H13V-1H-13z" fill="#4b3f94"/><path class="blink" d="M-13-7H13V5H-13z" fill="#4b3f94"/></g></g></g>
    ${under}<path id="arm" stroke="#4b3f94" stroke-width="22" stroke-linecap="round" fill="none"/>
    ${r.kind === 'tin' ? '' : '<g id="paws"><ellipse cx="164" cy="172" rx="17" ry="10" fill="#4b3f94"/><ellipse cx="236" cy="172" rx="17" ry="10" fill="#4b3f94"/><path d="M159 176v4M166 177v4M231 177v4M238 176v4" stroke="#8d84c0" stroke-width="2"/></g>'}
    ${wide.map((n, row) => times(n, k => piece(`fish${row}-${k}`, 'Fish', `<rect x="-25" y="-24" width="50" height="48" fill="#0000"/><g class="wiggle">${fish(row)}${r.kind === 'line' ? '<path d="M-3-27h6v18h-6z" fill="#fff3e0"/><path d="M0-27v18" stroke="#c9a06a" stroke-width="1.4"/>' : ''}</g>`, `glide${r.kind === 'line' ? ' pinned-line' : ''}`))).join('')}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.pip, wide = R.wide(r), all = wide.flatMap((n, row) => Array.from({ length: n }, (_, k) => ({ row, k, id: `fish${row}-${k}` })));
    const bad = r.kind === 'rotten' || r.kind === 'tin', sleepy = () => !!r.fresh && api.memory.pip !== 'awake'; let thinking = false, first = true, was = R.start(r), held = null, press = () => {};
    FX.ambient(['star', .15], ['firefly', 1.2]); const speak = (t, ms) => FX.bubble(200, 54, t, ms); later(() => speak(sleepy() ? g.sleepy[0] : g.voice.start[0]), 500);
    // Pip watches whatever you point at
    const pupils = [...$('pip-head').querySelectorAll('ellipse')].slice(1), watch = (x, y) => pupils.forEach(e => { e.style.transform = `translate(${Math.max(-2.6, Math.min(2.6, (x - 200) / 45))}px,${Math.max(-1, Math.min(1.8, (y - 100) / 80))}px)`; });
    $('board').onpointermove = e => { const b = $('board').getBoundingClientRect(); if (!thinking) watch((e.clientX - b.x) / b.width * 400, (e.clientY - b.y) / b.height * 360); };
    at($('pip'), 200, 96);
    const lids = shut => { $('pip-lids').style.display = shut ? '' : 'none'; }, mood = m => lids(m === 'smug' || (m === 'look' && sleepy()));
    if (r.fresh) {
      const box = document.createElement('div'); box.className = 'mood'; box.append('Pip is'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'How well Pip plays');
      for (const [key, words] of [['sleepy', 'half asleep'], ['awake', 'wide awake']]) { const b = document.createElement('button'); b.textContent = words; b.dataset.mood = key; b.addEventListener('click', () => { api.memory.pip = key; api.keep(); press(); mood('look'); speak(key === 'awake' ? g.voice.start[0] : g.sleepy[1]); }); box.append(b); }
      press = () => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.mood === 'sleepy') === sleepy())); press(); api.extra.append(box);
    }
    const pass = document.createElement('p'); pass.className = 'order'; pass.textContent = r.tip; api.extra.append(pass);
    const goes = (s, row, k) => all.filter(f => R.there(s, r, f.row, f.k) && (r.kind === 'tin' ? f.row >= row && f.k >= k : f.row === row && (r.kind === 'line' ? f.k === k : f.k >= k)));
    const mine = to => {
      held = null; const s = api.state;
      if (R.over(to)) { // you took the very last one
        if (bad) { mood('smug'); speak(g.voice.gift[0], 3500); api.sound(-6); api.go(to); return api.say('That was the rotten one, and it was yours. Undo, or start again.'); }
        cheer(); return api.go(to);
      }
      const clever = !R.winning(to.rows, r); thinking = true; show(to); mood('look'); api.say('Pip is thinking.'); if (Math.random() < .5) speak(api.any(sleepy() ? g.sleepy : g.voice.think), 800);
      // Half asleep, Pip often grabs whatever is nearest, though never the rotten one by accident
      const wild = R.moves(to, r, 'pip').filter(m => !bad || !R.over(m.to)), reply = (sleepy() && wild.length && Math.random() < .5 ? wild[Math.floor(Math.random() * wild.length)] : R.best(to, r, 'pip')).to;
      later(() => {
        thinking = false; const gone = all.filter(f => R.there(to, r, f.row, f.k) && !R.there(reply, r, f.row, f.k)), n = gone.length, [px, py] = this.place(r, gone[0].row, gone[0].k), from = px < 200 ? 164 : 236;
        api.sound(-2); $('arm').setAttribute('d', `M${from} 160Q${from} ${py} ${px} ${py}`); FX.once($('arm'), 'swipe', 600); watch(px, py);
        if (R.won(reply, r)) { cheer(g.voice.yuck[0]); FX.burst('smoke', 9, px, py, '#9dbb3f'); return api.go(reply); }
        api.go(reply); const over = R.over(reply); speak(over ? g.voice.won[0] : api.any(clever ? g.voice.good : g.voice.bad), over ? 3500 : 1800); mood(over ? 'smug' : 'look');
        api.say(over ? 'Pip takes the last fish and looks unbearable. Undo, or start again.' : `Pip took ${n === 1 ? 'one fish' : n + ' fish'}. Your turn.`);
      }, api.calm ? 0 : 850);
    };
    const cheer = words => { if (sleepy()) { api.memory.pip = 'awake'; api.keep(); press(); api.result = g.woken + ' '; } mood('sad'); speak(words || g.voice.lost[0], 4000); FX.burst('confetti', 90, 200, 230); };
    for (const { row, k, id } of all) {
      const el = $(id), light = on => { for (const f of goes(api.state, row, k)) $(f.id).classList.toggle('lit', (on && !thinking) || held?.id === f.id); };
      el.addEventListener('pointerenter', e => light(e.pointerType !== 'touch')); el.addEventListener('pointerleave', () => light(false));
      api.tap(id, () => {
        if (thinking || !R.there(api.state, r, row, k) || R.over(api.state)) return; light(false); api.sound(k + 2);
        if (r.kind !== 'line') return mine(R.take(api.state, r, row, k, 'you'));
        if (held && held.row === row && Math.abs(held.k - k) < 2) return mine(R.take(api.state, r, row, k, 'you', held.k));
        held = { row, k, id }; hold(); api.say('Tap it again to take just that one, or tap the fish beside it to take both.');
      });
    }
    const hold = () => { for (const f of all) { $(f.id).classList.toggle('picked', held?.id === f.id); $(f.id).classList.toggle('lit', held?.id === f.id); } };
    const show = s => {
      const left = R.left(s, r);
      for (const { row, k, id } of all) {
        const el = $(id), [x, y] = this.place(r, row, k), here = R.there(s, r, row, k), n = here ? goes(s, row, k).length : 0;
        if (here) at(el, x, y); else if (first || R.there(was, r, row, k)) at(el, s.last === 'pip' ? 200 : x, s.last === 'pip' ? 170 : 400, 'scale(.4)');
        el.classList.toggle('gone', !here); el.setAttribute('tabindex', here ? 0 : -1); el.setAttribute('aria-label', r.kind === 'line' ? `Row ${row + 1}, place ${k + 1}` : `Row ${row + 1}: take ${n}`);
        el.classList.toggle('stink', here && ((r.kind === 'tin' && !row && !k) || (r.kind === 'rotten' && left === 1)));
      }
      was = s; first = false; hold();
    };
    return (s, how) => { if (how !== 'say') held = null; if (!R.won(s, r)) mood(R.over(s) ? 'smug' : 'look'); show(s); if (how === 'say') api.help?.tap?.forEach(f => $(f).classList.add('lit')); };
  },
};
