// Four more games: numbers, letters, memory and illusions. Same shape as games.js.
GAMES.stars = {
  box: n => ({ size: n === 4 ? 78 : 37, x0: n === 4 ? 44 : 33.5, y0: n === 4 ? 24 : 13.5 }),
  scene(r) {
    const n = Rules.stars.size(r), b = Math.sqrt(n), { size, x0, y0 } = this.box(n), side = size * n;
    return `<linearGradient id="sky" x2=".4" y2="1"><stop stop-color="#0d0930"/><stop offset=".55" stop-color="#2b1a78"/><stop offset="1" stop-color="#8f2f8a"/></linearGradient><rect width="400" height="360" fill="url(#sky)"/>
    ${times(70, i => `<circle cx="${rnd(i + 5) * 400}" cy="${rnd(i + 91) * 360}" r="${.5 + rnd(i) * 1.1}" fill="#fff" opacity="${.3 + rnd(i + 2) * .6}"/>`)}
    <path d="M0 360V338Q60 322 120 340T250 338 400 330V360z" fill="#0a0626"/>
    ${times(n * n, i => { const x = x0 + i % n * size, y = y0 + Math.floor(i / n) * size, c = size / 2; return `<g class="tap star-cell" id="cell${i}" role="button" tabindex="0"><rect class="back" x="${x + 1}" y="${y + 1}" width="${size - 2}" height="${size - 2}" rx="${size / 6}"/><circle class="glow" cx="${x + c}" cy="${y + c}" r="${size * .46}" fill="#ffd23f" opacity="0"/><text x="${x + c}" y="${y + c + size * .2}" text-anchor="middle" font-size="${size * .58}" font-weight="900"></text><g class="notes" font-size="${size * .27}" font-weight="800" text-anchor="middle">${times(n, k => `<text x="${x + (k % b + .5) * size / b}" y="${y + (Math.floor(k / b) + .78) * size / b}">${k + 1}</text>`)}</g></g>`; })}
    ${times(b - 1, k => { const p = (k + 1) * b * size; return `<path d="M${x0 + p} ${y0}v${side}M${x0} ${y0 + p}h${side}" stroke="#ffd98a" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`; })}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.stars, n = R.size(r), groups = R.groups(n), { size, x0, y0 } = this.box(n), done = new Set(); let sel = r.givens.indexOf('0'), pencil = false;
    FX.ambient(['star', .3], ['firefly', .8]);
    const pad = document.createElement('div'); pad.className = 'pad'; pad.innerHTML = times(n, k => `<button data-x="${k + 1}">${k + 1}</button>`) + '<button class="wide" id="pencil" aria-pressed="false">Notes</button>'; api.extra.append(pad);
    const enter = x => { const s = api.state; if (sel < 0 || +r.givens[sel] || R.won(s, r)) return; if (pencil && s.v[sel]) return; api.sound(x); api.go(pencil ? R.note(s, sel, x) : R.put(s, sel, x)); };
    pad.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'pencil') { pencil = !pencil; b.setAttribute('aria-pressed', pencil); } else enter(+b.dataset.x); });
    const show = (s, glow) => {
      const clash = new Set(groups.flatMap(g => g.filter(i => s.v[i] && g.some(j => j !== i && s.v[j] === s.v[i])))), near = new Set(groups.filter(g => g.includes(sel)).flat());
      s.v.forEach((x, i) => {
        const el = $('cell' + i), t = el.querySelector('text'), given = +r.givens[i]; t.textContent = x || ''; t.setAttribute('fill', clash.has(i) ? '#ff6b7f' : given ? '#fff' : '#ffd23f');
        const back = el.querySelector('.back'); back.setAttribute('fill', glow === i ? '#ffb02e' : i === sel ? '#ff5c9d' : x && x === s.v[sel] ? '#6a49d6' : near.has(i) ? '#ffffff30' : '#ffffff14');
        [...el.querySelector('.notes').children].forEach((t, k) => { t.setAttribute('fill', !x && s.notes[i]?.includes(k + 1) ? '#cfe3ff' : 'none'); });
        el.setAttribute('aria-label', `Row ${Math.floor(i / n) + 1}, column ${i % n + 1}, ${x || 'empty'}`);
      });
      [...pad.children].forEach(b => b.dataset.x && b.classList.toggle('spent', s.v.filter(x => x === +b.dataset.x).length === n));
    };
    r.givens.split('').forEach((_, i) => { api.tap('cell' + i, () => { sel = i; show(api.state); }); $('cell' + i).addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key]; if (d && r.givens[i + d] !== undefined) { e.preventDefault(); sel = i + d; $('cell' + sel).focus(); show(api.state); } else if (+e.key >= 1 && +e.key <= n) { sel = i; enter(+e.key); } }); });
    return (s, how) => {
      if (how === 'say') { sel = api.help.cell; return show(s, sel); }
      show(s); const wave = (g, wait = 0) => g.forEach((i, k) => later(() => { const el = $('cell' + i); if (!el) return; el.classList.remove('comet'); el.getBoundingClientRect(); el.classList.add('comet'); }, wait + k * 55));
      const full = groups.map((g, k) => [g, k]).filter(([g]) => g.every(i => s.v[i] === +r.answer[i]));
      if (!how) { const fresh = full.filter(([, k]) => !done.has(k)); if (fresh.length) { fresh.forEach(([g]) => wave(g)); for (let i = 0; i < 4; i++) api.sound(4 + i, i * .07); const m = fresh[0][0][Math.floor(n / 2)]; FX.bubble(x0 + (m % n + .5) * size, y0 + Math.floor(m / n) * size, api.any(g.voice.line), 1300); }
        if (R.won(s, r)) for (let i = 0; i < 7; i++) later(() => { FX.firework(50 + Math.random() * 300, 50 + Math.random() * 200, api.any(['#ffd23f', '#ff5c9d', '#3cc6ea', '#8fd14f'])); wave(groups[i % n]); }, i * 260); }
      done.clear(); full.forEach(([, k]) => done.add(k));
    };
  },
};

GAMES.post = {
  peg: i => [62 + i * 92, 92 + Math.sin((i + .5) / 4 * Math.PI) * 26],
  scene(r) {
    return `<rect width="400" height="360" fill="#a8431f"/>${times(14, i => `<path d="M${i * 30} 0v262" stroke="#983815" stroke-width="3"/>`)}
    <g transform="translate(6 62)"><path d="M285 94h84v96h-84z" fill="#fff3e0"/><path d="M292 101h70v82h-70z" fill="#1b2a6b"/><circle cx="342" cy="122" r="10" fill="#ffe08a"/><path d="M327 101v82M292 142h70" stroke="#fff3e0" stroke-width="5"/></g>
    <g transform="translate(20 176)">${times(3, y => times(4, x => `<rect x="${x * 25}" y="${y * 27}" width="23" height="25" rx="2" fill="#7a2e12"/><path d="M${x * 25 + 5} ${y * 27 + 25}V${y * 27 + 9}h${8 + rnd(x + y * 4) * 6}v16z" fill="${['#ffe3a9', '#ffb3c7', '#c9e6f2'][(x + y) % 3]}"/>`))}</g>
    <path d="M0 262H400V360H0z" fill="#6b2a14"/><path d="M0 262H400V274H0z" fill="#e8833a"/>
    <g id="clerk" class="glide"><g class="idle"><g class="act"><path d="M-44 90C-46 30-26 16 0 16S46 30 44 90z" fill="#8a5a3b"/><path d="M-22 90C-24 46-12 34 0 34S24 46 22 90z" fill="#d9a873"/><path d="M-13 46l6 5 7-5 7 5 6-5M-13 60l6 5 7-5 7 5 6-5" stroke="#8a5a3b" stroke-width="2.4" fill="none"/><g transform="scale(1.8)">${HEADS.owl}<circle cx="-8" cy="-2" r="9.5" fill="none" stroke="#ffd23f" stroke-width="1.6"/><circle cx="8" cy="-2" r="9.5" fill="none" stroke="#ffd23f" stroke-width="1.6"/><path class="blink" d="M-17-11H17V7H-17z" fill="#8a5a3b"/><path d="M-16-15H16L12-23H-12z" fill="#23307d"/><path d="M-19-15H19" stroke="#1b1533" stroke-width="3" stroke-linecap="round"/></g></g></g></g>
    <g><path d="M48 262v-20h-14l12-32h20l12 32H64v20z" fill="#1f7a6b"/><path d="M34 242h44l22 46H12z" fill="#ffe08a" opacity=".22"/></g>
    <path d="M10 74Q200 150 390 74" stroke="#ffe3a9" stroke-width="3" fill="none"/>
    ${r.letters.map((_, i) => { const [x, y] = this.peg(i); return piece('peg' + i, `Peg ${i + 1}`, `<g transform="translate(${x} ${y})"><rect x="-34" y="-20" width="68" height="84" fill="#0000"/><rect x="-28" y="6" width="56" height="40" rx="4" fill="none" stroke="#ffe3a9" stroke-width="2.4" stroke-dasharray="6 5"/><path d="M-5-12H5V10H-5z" fill="#ffd23f"/><path d="M-5-2H5" stroke="#a34d0c" stroke-width="2"/><text y="32" text-anchor="middle" font-size="16" font-weight="900" fill="#ffe3a9">${['1st', '2nd', '3rd', '4th'][i]}</text></g>`); }).join('')}
    ${r.letters.map((_, i) => piece('env' + i, 'Letter', `<rect x="-32" y="-26" width="64" height="56" fill="#0000"/><g class="sway" style="animation-delay:-${i}s"><rect x="-29" y="-20" width="58" height="42" rx="3" fill="${['#fff0c9', '#a9d3f2', '#ffc2d2', '#cfe8b0'][i]}"/><path d="M-29-18 0 5 29-18" fill="none" stroke="#7a2e12" stroke-width="2.4"/><circle cy="4" r="6.5" fill="${['#c23a1e', '#23307d', '#c2185b', '#1f7a6b'][i]}"/></g>`, 'glide')).join('')}`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.post, order = [2, 0, 3, 1]; let held = null;
    const papers = document.createElement('div'); papers.className = 'letters'; const cards = [];
    for (const i of order) { const b = document.createElement('button'), l = r.letters[i]; for (const [tag, t] of [['b', l.from], ['i', l.date], ['span', l.text]]) { const e = document.createElement(tag); e.textContent = t; b.append(e); } b.style.borderTop = `7px solid ${['#e8c25a', '#5f9fd0', '#e0648c', '#6fa94a'][i]}`; b.addEventListener('click', () => { if (!R.won(api.state)) take(i); }); cards[i] = b; papers.append(b); }
    api.extra.append(papers); FX.ambient(['firefly', .8]);
    at($('clerk'), 200, 196); const owl = (t, ms) => FX.bubble(200, 158, t, ms); later(() => owl(g.voice.start[0]), 500);
    const show = s => r.letters.forEach((l, i) => { const p = s.pegs.indexOf(i), [x, y] = p < 0 ? [104 + order.indexOf(i) * 74, 316] : this.peg(p); at($('env' + i), x, p < 0 ? y : y + 30, held === i ? 'scale(1.18)' : ''); $('env' + i).setAttribute('aria-label', l.from); cards[i].className = held === i ? 'held' : p >= 0 ? 'pinned' : ''; cards[i].querySelector('em')?.remove(); if (p >= 0) { const e = document.createElement('em'); e.textContent = p + 1; cards[i].append(e); } });
    const take = i => { const p = api.state.pegs.indexOf(i); if (held !== null && held !== i && p >= 0) return pin(p); if (held === i && p >= 0) { held = null; return api.go(R.pin(api.state, i, p)); } held = held === i ? null : i; api.sound(6); show(api.state); };
    const pin = p => { if (held === null) return api.say('Tap a letter first, then a peg.'); const l = held; held = null; api.sound(p); const to = R.pin(api.state, l, p); api.go(to); FX.once($('clerk').querySelector('.act'), 'nod', 450); if (!R.won(to) && !to.pegs.includes(null)) { owl(api.any(g.voice.wrong), 2600); api.sound(-6); } };
    r.letters.forEach((_, i) => { api.tap('env' + i, () => take(i)); api.tap('peg' + i, () => pin(i)); });
    return (s, how) => { if (how !== 'say') held = null; show(s); if (!how && R.won(s)) { owl(g.voice.won[0], 4000); FX.once($('clerk').querySelector('.act'), 'hop', 700); FX.burst('confetti', 80, 200, 120); } };
  },
};

GAMES.magpie = {
  spot(n, i) { const c = n > 6 ? (n > 9 ? 4 : 3) : 3, rows = Math.ceil(n / c), row = Math.floor(i / c), left = Math.min(c, n - row * c); return [200 + (i % c - (left - 1) / 2) * (c === 4 ? 56 : 66), 168 + (row - (rows - 1) / 2) * 50]; },
  bird: `<path d="M-30 4C-24-16-2-20 14-12 24-22 40-16 40-6L54-2 40 4C34 18 8 26-14 14z" fill="#1b1533"/><path d="M-10 8C2 0 18 2 24 8 14 20-2 20-10 8z" fill="#fff"/><circle cx="32" cy="-8" r="4" fill="#fff"/><circle cx="33" cy="-8" r="2.2" fill="#1b1533"/><path d="M40-8 56-3 41 3z" fill="#5a5f7a"/><path d="M-26 4-66 18-60 6-68-2z" fill="#23479c"/>`,
  scene(r) {
    return `<rect width="400" height="360" fill="#146b80"/>${times(48, i => `<path d="M${i % 8 * 54 + (Math.floor(i / 8) % 2) * 27} ${Math.floor(i / 8) * 44 + 6}l7 8-7 8-7-8z" fill="#1c7c92"/>`)}
    <path d="M0 262H400V360H0z" fill="#4d1f3a"/><path d="M0 254H400V266H0z" fill="#6d3052"/>
    <rect x="66" y="78" width="268" height="190" rx="24" fill="#a34d0c"/><rect x="66" y="72" width="268" height="188" rx="24" fill="#f08c2e"/><rect x="78" y="84" width="244" height="164" rx="16" fill="#ffe3a9"/><path d="M78 100a16 16 0 0 1 16-16H306a16 16 0 0 1 16 16v5a16 16 0 0 0-16-13H94a16 16 0 0 0-16 13z" fill="#d9a55a"/>
    <g transform="translate(34 218)"><circle cy="-34" r="50" fill="#ffd98a" opacity=".16"/><path d="M-9-26H9V26H-9z" fill="#fff3e0"/><path d="M-18 24H18L12 34H-12z" fill="#5b7fa6"/><g class="flame" id="wick"><path d="M0-56C10-44 7-29 0-29S-10-44 0-56z" fill="#ff9f1c"/><path d="M0-46C5-39 4-31 0-31S-5-39 0-46z" fill="#ffe08a"/></g></g>
    ${Object.keys(THINGS).map(k => `<g id="thing-${k}" class="glide" style="opacity:0"><g class="act">${THINGS[k]}</g></g>`).join('')}
    ${times(6, i => piece('offer' + i, 'Option', `<g transform="translate(${50 + i * 60} 316)"><rect x="-27" y="-29" width="54" height="58" rx="13" fill="#fff"/><g class="act" id="offer-art${i}"></g></g>`))}
    <g id="magpie" class="glide"><g class="idle"><g class="act">${this.bird}<path d="M4 16V28M14 16V28" stroke="#5a5f7a" stroke-width="3"/></g></g></g>
    <g id="night"><rect width="400" height="360" fill="#0a0620"/><circle cx="60" cy="60" r="20" fill="#2b2350"/><g id="flyby"><g transform="scale(1.5)"><g opacity=".9">${this.bird.replace('#fff"/><circle', '#7d86c9"/><circle')}</g><path class="wingbeat" d="M-8-4C-14-46 4-62 24-58 16-40 16-22 12-4z" fill="#3a2f78"/><circle cx="32" cy="-8" r="5" fill="#ffe08a"/><circle cx="33" cy="-8" r="2" fill="#1b1533"/></g></g></g>`;
  },
  play(api) {
    const { round: r, game: g, $ } = api, R = Rules.magpie; let busy = false;
    const blow = document.createElement('button'); blow.className = 'go'; blow.id = 'blow'; blow.textContent = 'Blow out the candle'; api.extra.append(blow);
    at($('magpie'), 310, 46); const caw = (t, ms) => FX.bubble(226, 54, t, ms); later(() => caw(g.voice.start[0]), 500);
    const draw = s => {
      const tray = s.dark ? [...s.after, ...s.found] : s.tray;
      for (const k in THINGS) { const i = tray.indexOf(k), el = $('thing-' + k); if (i >= 0) at(el, ...this.spot(tray.length, i)); el.style.opacity = i >= 0 ? 1 : 0; }
      s.offer.forEach((k, i) => { const el = $('offer' + i), used = s.found.includes(k) || s.out.includes(k); el.style.display = s.dark ? '' : 'none'; el.style.opacity = used ? .25 : 1; if (!$('offer-art' + i).firstChild) $('offer-art' + i).innerHTML = THINGS[k]; el.setAttribute('aria-label', k); });
      blow.style.visibility = s.dark ? 'hidden' : ''; if (s.dark) api.say(R.won(s) ? '' : s.gone.length - s.found.length === 1 ? 'One thing is missing. Which of these was it?' : 'Two things are missing. Which of these?');
    };
    const steal = () => { if (busy || api.state.dark) return; busy = true; blow.disabled = true; const swap = () => { busy = false; api.go(R.steal(api.state)); }; if (FX.calm) return swap(); FX.hush(); FX.burst('smoke', 8, 34, 170, '#ccc'); api.sound(-8); for (const w of [500, 640, 800]) later(() => api.sound(-3), w); FX.once($('night'), 'night', 2000); FX.once($('flyby'), 'flyby', 1900); later(swap, 1000); };
    blow.addEventListener('click', steal);
    for (let i = 0; i < 6; i++) api.tap('offer' + i, () => { const s = api.state, k = s.offer[i]; if (s.found.includes(k) || s.out.includes(k)) return; const right = s.gone.includes(k), to = R.pick(s, k); api.sound(right ? 8 : -6); if (!right) { FX.once($('magpie').querySelector('.act'), 'hop'); caw(api.any(g.voice.wrong)); } else caw(R.won(to) ? g.voice.won[0] : g.voice.found[0], 2600); api.go(to); if (!R.won(to)) draw(to); });
    return (s, how) => { if (how === 'say') return; draw(s); if (!how && R.won(s)) { FX.burst('confetti', 80, 200, 150); s.found.forEach(k => FX.once($('thing-' + k).querySelector('.act'), 'hop', 700)); at($('magpie'), 470, -40); } else at($('magpie'), 310, 46); };
  },
};

GAMES.eyes = {
  parts: { // left (fixed), right (moved by the slider), the decoys that do the fooling, and guides shown at the end
    moons: v => { const R = 24, q = R * Rules.eyes.size(v); return { fixed: `<circle cx="118" cy="146" r="${R}" fill="#ffd23f"/>`, moved: `<circle cx="292" cy="146" r="${q}" fill="#ffd23f"/>`, trick: times(6, i => `<circle cx="${118 + 66 * Math.cos(i * 1.047)}" cy="${146 + 66 * Math.sin(i * 1.047)}" r="29" fill="#a98bff"/>`) + times(9, i => `<circle cx="${292 + 45 * Math.cos(i * .698)}" cy="${146 + 45 * Math.sin(i * .698)}" r="7.5" fill="#a98bff"/>`), guide: `<path d="M94 ${146 - R}H316M94 ${146 + R}H316" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>` }; },
    wands: v => { const L = 90, q = L * Rules.eyes.size(v), arrow = (x, y, d) => `<path d="M${x + d * 24} ${y - 22}L${x} ${y}L${x + d * 24} ${y + 22}" stroke="#ff5c9d" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; return { fixed: `<path d="M${200 - L} 104H${200 + L}" stroke="#ffd23f" stroke-width="9"/>`, moved: `<path d="M${200 - q} 192H${200 + q}" stroke="#ffd23f" stroke-width="9"/>`, trick: arrow(200 - L, 104, 1) + arrow(200 + L, 104, -1), after: arrow(200 - q, 192, -1) + arrow(200 + q, 192, 1), guide: `<path d="M${200 - L} 86V214M${200 + L} 86V214" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>` }; },
    hat: v => { const W = 130, h = W * Rules.eyes.size(v); return { fixed: `<path d="M${200 - W / 2} 234H${200 + W / 2}" stroke="#ff5c9d" stroke-width="12"/>`, moved: `<path d="M172 ${234 - h}H228V230H172z" fill="#ffd23f"/><path d="M172 212H228V228H172z" fill="#ff5c9d"/>`, trick: '', guide: `<path d="M172 ${234 - W}H290M200 ${234 - W}" stroke="#fff" stroke-width="2.4" stroke-dasharray="6 5"/><text x="296" y="${238 - W}" font-size="14" font-weight="800" fill="#fff">true</text>` }; },
    doves: v => { const shade = 128 + (v - 50) * 1.5, dove = (x, f) => `<path transform="translate(${x} 150)" d="M-34 6C-20-22 4-14 8-24 12-36 30-34 31-22L42-18 31-14C30 14 4 26-10 20L-40 28z" fill="rgb(${f},${f},${f})"/>`; return { back: '<g class="trick"><rect x="44" y="76" width="156" height="150" fill="#1a1a1a"/><rect x="200" y="76" width="156" height="150" fill="#ececec"/></g>', fixed: dove(120, 128), moved: dove(278, Math.round(shade)), trick: '', guide: '<path d="M160 150H238" stroke="rgb(128,128,128)" stroke-width="16"/>' }; },
  },
  scene(r) {
    return `<rect width="400" height="360" fill="#2a1558"/><path d="M90 0H310L372 290H28z" fill="#3c2280"/>${times(8, i => `<path d="M${i * 9 - 8} 0q12 150-4 292h14q14-142 0-292z" fill="${i % 2 ? '#c2185b' : '#8f1246'}" transform="scale(.75 1)"/><path d="M${i * 9 - 8} 0q12 150-4 292h14q14-142 0-292z" fill="${i % 2 ? '#c2185b' : '#8f1246'}" transform="translate(400) scale(-.75 1)"/>`)}
    <path d="M0 0H400V30${times(8, () => 'q-25 28-50 0')}z" fill="#d7266d"/><path d="M0 0H400V8H0z" fill="#ffd23f"/><path d="M0 286H400V360H0z" fill="#7d3a1c"/><path d="M0 286H400V296H0z" fill="#b5602f"/>${times(9, i => `<circle cx="${24 + i * 44}" cy="350" r="9" fill="#ffd23f"/><circle cx="${24 + i * 44}" cy="350" r="16" fill="#ffd23f" opacity=".2"/>`)}
    <g id="stage"></g>
    <g id="rabbit" class="glide"><g class="idle"><g class="act"><path d="M-26 74C-28 24-14 16 0 16S28 24 26 74z" fill="#1b1533"/><path d="M-8 18H8L0 50z" fill="#fff"/><path d="M-10 18 0 24 10 18V32L0 26-10 32z" fill="#d7263d"/><path d="M22 40 44 22" stroke="#1b1533" stroke-width="9" stroke-linecap="round"/><path d="M42 24 62 2" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M57 7 62 2" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>${guest('rabbit', 1.15)}</g></g></g>`;
  },
  play(api) {
    const { round: r, game: g, $ } = api; let v = api.state.v; // the slider moves freely; only the reveal counts as a move
    const order = document.createElement('p'); order.className = 'order'; order.textContent = r.ask;
    const slider = Object.assign(document.createElement('input'), { type: 'range', id: 'slider', min: 0, max: 100, value: v }); slider.setAttribute('aria-label', r.ask);
    const reveal = document.createElement('button'); reveal.className = 'go'; reveal.id = 'reveal'; reveal.textContent = 'Reveal the trick'; api.extra.append(order, slider, reveal);
    FX.ambient(['firefly', 1]); at($('rabbit'), 70, 262); const talk = (t, ms) => FX.bubble(76, 212, t, ms); later(() => talk(g.voice.start[0], 1800), 500);
    const draw = () => { const p = this.parts[r.kind](v); $('stage').innerHTML = `${p.back || ''}${p.fixed}${p.moved}<g class="trick">${p.trick}</g><g class="trick">${p.after || ''}</g><g class="guide">${p.guide}</g>`; };
    slider.addEventListener('input', () => { v = +slider.value; draw(); }); reveal.addEventListener('click', () => api.go({ v, shown: true }));
    draw();
    return s => {
      slider.disabled = reveal.disabled = s.shown; if (!s.shown) { $('stage').classList.remove('shown'); return; }
      $('stage').getBoundingClientRect(); $('stage').classList.add('shown'); const off = Math.round(Math.abs(Rules.eyes.size(v) - 1) * 100);
      FX.once($('rabbit').querySelector('.act'), 'hop', 600); FX.burst('smoke', 12, 132, 262, '#ffd23f'); FX.burst('confetti', off < 4 ? 90 : 25, 200, 150);
      later(() => talk(off < 3 ? g.voice.good[0] : off < 9 ? g.voice.near[0] : g.voice.far[0], 4500), 500); api.result = r.kind === 'doves' ? (off < 3 ? 'Spot on. ' : `Your dove was ${v > 50 ? 'lighter' : 'darker'} than it looked. `) : off < 1 ? 'Spot on. ' : `You were ${off}% too ${r.kind === 'moons' ? (v > 50 ? 'big' : 'small') : r.kind === 'wands' ? (v > 50 ? 'long' : 'short') : v > 50 ? 'tall' : 'short'}. `;
    };
  },
};
