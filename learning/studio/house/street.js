// The front page is one street and one sky. Drag the sun across and it becomes the moon: the colors, the lights,
// the people and what they say in French all follow it. Drawn for this project; the animals are the puzzle room's own.
{
const $ = s => document.querySelector(s), svg = $('#street'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pick = l => l[Math.floor(Math.random() * l.length)];

// ---- Colors that change with the hour. c(noon, dusk, night) gives an element a fill that follows the sun.
const paints = [], c = (...three) => { paints.push(three.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)))); return `var(--p${paints.length - 1})`; };
const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`, R = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`, O = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const T = (x, y, text, size, fill, more = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" ${more}>${text}</text>`;
const LIT = '#ffd76a', pane = c('#bfeaf5', '#5b3f8c', '#1d1c55'), wood = c('#8a3b2a', '#6b2745', '#2d1c54'), cream = c('#fff6ea', '#ffd9cf', '#8f86d8'), far1 = c('#7fd3dc', '#b8527f', '#2b2a80'), far2 = c('#4fb9b0', '#8a3a7c', '#211f66');
const awning = (x, y, w, n, a, b) => times(n, i => { const k = w / n; return P(`M${x + 6 + i * (w - 12) / n} ${y}h${(w - 12) / n}L${x + (i + 1) * k} ${y + 34}q${-k / 2} 16 ${-k} 0z`, i % 2 ? a : b); });
// A window that someone can answer. Tapping it puts the light on.
const knock = (x, y, w, h, who, shutter) => `<g class="knock" data-who="${who}" role="button" tabindex="0" aria-label="Knock on a window">${R(x - 4, y - 4, w + 8, h + 8, cream, 3)}${R(x, y, w, h, pane)}<g class="lit">${R(x, y, w, h, LIT)}</g><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g class="who">${guestAt(who, w / 2, h)}</g></svg>${shutter ? P(`M${x} ${y}h${w / 2}v${h}h${-w / 2}z`, shutter, 'class="sh l"') + P(`M${x + w / 2} ${y}h${w / 2}v${h}h${-w / 2}z`, shutter, 'class="sh r"') : ''}</g>`;
const PEOPLE = {
  colette: '<path d="M-24 40Q-22 18 0 18T24 40z" fill="#7b4fe0"/><circle cy="-22" r="8" fill="#efe8fb"/><circle r="17" fill="#f6cba6"/><path d="M-18 0C-20-24 20-24 18 0 10-12-10-12-18 0z" fill="#efe8fb"/><g fill="#fff" stroke="#e02f4b" stroke-width="2"><circle cx="-7" cy="2" r="5.4"/><circle cx="7" cy="2" r="5.4"/></g><circle cx="-7" cy="2" r="1.9" fill="#1b1533"/><circle cx="7" cy="2" r="1.9" fill="#1b1533"/><path d="M-5 10Q0 15 5 10" fill="none" stroke="#a1452e" stroke-width="2" stroke-linecap="round"/>',
  waiter: '<path d="M-25 40Q-22 18 0 18T25 40z" fill="#fff"/><path d="M0 22-9 17V27zM0 22 9 17V27z" fill="#e8304f"/><circle r="17" fill="#eeb58a"/><path d="M-18-2C-18-24 18-24 18-2 8-11-6-12-18-2z" fill="#3a2330"/><circle cx="-6" r="2.2" fill="#1b1533"/><circle cx="6" r="2.2" fill="#1b1533"/><path d="M0 6C-5 2-12 4-14 10-8 12-3 11 0 9 3 11 8 12 14 10 12 4 5 2 0 6z" fill="#3a2330"/>',
  neighbor: '<path d="M-24 40Q-22 18 0 18T24 40z" fill="#22b07d"/><circle r="17" fill="#a5663f"/><path d="M-19 4C-24-26 24-26 19 4 14-8 8-12 0-12S-14-8-19 4z" fill="#ff4f79"/><circle cx="-6" cy="1" r="2.2" fill="#1b1533"/><circle cx="6" cy="1" r="2.2" fill="#1b1533"/><path d="M-6 8Q0 15 6 8z" fill="#fff"/>',
};
const guestAt = (who, x, h) => `<g transform="translate(${x} ${h - 20})">${PEOPLE[who] || HEADS[who]}</g>`;
const lamp = x => `<g class="lamp"><path class="beam" d="M${x} 420L${x - 74} 602H${x + 74}z" fill="#ffd76a"/>${R(x - 3, 424, 6, 178, wood)}${P(`M${x - 13} 424h26l-5-30h-16z`, c('#fff6ea', '#ffe08a', '#fff0b0'))}${P(`M${x - 15} 396h30l-15-15z`, wood)}${R(x - 10, 596, 20, 8, wood, 2)}</g>`;
const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="breeze">${R(-4, -40, 8, 42, wood)}${P('M0-190C44-150 40-60 0-34-40-60-44-150 0-190z', c('#1f9a6a', '#4a3a86', '#1c2a6e'))}${P('M0-190C44-150 40-60 0-34z', c('#167a58', '#3b2c74', '#152058'))}</g></g>`;

// ---- The puzzle house: its windows are a number picture. Every window is a light switch.
const HEART = ['.#.#.', '#####', '#####', '.###.', '..#..'], TENANTS = ['mouse', 'fox', 'owl', 'bear', 'goose', 'rabbit', 'frog', 'goat', 'cat'];
const cells = HEART.flatMap((row, r) => [...row].map((v, k) => ({ x: 838 + k * 47, y: 322 + r * 31, on: v === '#', who: TENANTS[(r * 5 + k * 4) % TENANTS.length] })));
const switches = cells.map((w, i) => `<g class="switch" data-i="${i}" role="button" tabindex="0" aria-label="Light switch, row ${Math.floor(i / 5) + 1}, window ${i % 5 + 1}">${R(w.x - 3, w.y - 2, 46, 30, 'transparent')}${R(w.x, w.y, 40, 26, pane, 3)}${R(w.x, w.y, 40, 26, LIT, 3, 'class="glow"')}<svg x="${w.x}" y="${w.y}" width="40" height="26" viewBox="0 0 40 26"><g class="tenant"><g transform="translate(20 15) scale(.62)">${HEADS[w.who]}</g></g></svg></g>`).join('');
const layers = ['#19b5a5', '#ff5c7f', '#ffd23f', '#3f6fe8'].map((f, i) => R(1000 + i * 7, 214 - i * 13, 62 - i * 14, 14, c(f, f, ['#167d8c', '#a3357f', '#b98a4a', '#3344a8'][i]), 7)).join('');

const word = (text, x, w, y, size, hue) => [...text].map((ch, i) => `<g class="letter" style="--i:${i + (hue ? 8 : 0)}"><path d="M${x + (i + .5) * w / text.length} ${y}v30" stroke="${wood}" stroke-width="4"/>${T(x + (i + .5) * w / text.length, y, ch, size, hue ? c('#ffffff', '#ff9ec4', '#ffa8d0') : c('#ffffff', '#ffd76a', '#ffe08a'))}</g>`).join('');

svg.innerHTML = `
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s0)"/><stop offset=".55" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="soft"><rect y="380" x="-200" width="2000" height="230" fill="url(#fade)"/></mask></defs>
<rect x="-400" width="2400" height="670" fill="url(#sky)"/>
<g id="stars">${times(70, i => `<circle class="${i % 5 ? '' : 'twinkle'}" style="--i:${i}" cx="${rnd(i) * 1600}" cy="${rnd(i + 99) * 400}" r="${1 + rnd(i + 7) * 1.8}" fill="#fff"/>`)}</g>
<g id="disc"><circle class="halo" r="66" fill="var(--orb)" opacity=".22"/><circle r="44" fill="var(--orb)"/><g id="moon" fill="#c9bdf0"><circle cx="-14" cy="-12" r="9"/><circle cx="15" cy="4" r="6"/><circle cx="-6" cy="19" r="5"/></g></g>
<g class="deep" style="--deep:.35"><g id="clouds" fill="${c('#ffffff', '#ff9b8a', '#3b3a96')}">${[[180, 170, 1], [1240, 130, 1.25], [700, 250, .8], [1500, 260, .8]].map(([x, y, k], i) => `<g class="drift" style="--i:${i}"><path transform="translate(${x} ${y}) scale(${k})" d="M-70 18C-92 18-90-10-66-10-62-36-24-40-12-20 4-40 42-32 42-8 72-14 82 18 58 18z"/></g>`).join('')}</g></g>
<g class="deep" style="--deep:.6">${P('M-200 620V470l50-30 40 24v-60h70v44l60-38 56 38V360h20v-26h20v26h18v100h60l40-32 40 32v-70h110v40l46-34 44 34v-96l26-70 26 70v130h70l50-40 50 40v-80h34v-24h22v24h60v60l54-44 60 44V384h90v-40l40-30 40 30v96h76l40-34 40 34v-64h84v46l40-30 40 30v-70h26v-26h18v26h60v240z', far1)}</g>
<g class="deep" style="--deep:1">${P('M-200 620V520q90-60 200-26t190-10 170 14 190-24 200 22 190-26 180 24 200-20 180 30v116z', far2)}</g>
<g class="deep" style="--deep:1.4">
${tree(34, 602, 1.35)}${tree(1125, 602, 1)}
<g id="block">${R(70, 330, 190, 272, c('#ffc23c', '#e2673f', '#4b3aa0'))}${P('M58 332L84 276H246L272 332z', c('#d9402f', '#93284f', '#26206c'))}${[[92, 360, 'neighbor'], [148, 360, 'frog'], [204, 360, 'colette'], [92, 440, 'rabbit'], [148, 440, 'waiter'], [204, 440, 'mouse']].map(([x, y, who], i) => knock(x, y, 36, 48, who, i % 2 ? '' : c('#2b8fd6', '#5a3fa6', '#2c3f9c'))).join('')}${P('M140 602v-62q25-26 50 0v62z', c('#1f7f86', '#54307f', '#211c5c'))}</g>
<g id="shop">${R(290, 372, 186, 230, c('#8f5be8', '#8a3a96', '#3a2a90'))}${P('M280 374h206l-22-46H302z', c('#5c34b4', '#5b2580', '#211a68'))}${R(310, 384, 146, 34, c('#fff6ea', '#ffe3c0', '#ffd76a'), 4)}${T(383, 410, 'LIVRES', 25, '#7a2a8c')}${R(308, 440, 92, 104, pane, 3)}<g class="evening">${R(308, 440, 92, 104, LIT, 3)}</g>${[['#e8304f', 0, 60], ['#ffd23f', 15, 48], ['#19b5a5', 30, 66], ['#ff8b3d', 45, 52], ['#3f6fe8', 60, 62], ['#ff7fae', 75, 46]].map(([f, x, h]) => R(312 + x, 540 - h, 13, h, f, 1)).join('')}${R(304, 540, 100, 8, wood)}${P('M418 602v-140h40v140z', c('#ffd23f', '#f08a4a', '#6a4ac0'))}${O(450, 534, 3, wood)}</g>
<a id="to-french" href="french/index.html" aria-label="French"><g class="house">${R(505, 330, 288, 272, c('#ff6b5e', '#d63a6e', '#5b2f9e'))}${R(505, 330, 40, 272, c('#ef5148', '#b72c66', '#4a2589'))}${P('M492 332L520 256H778L806 332z', c('#2f63d8', '#4a3aa8', '#1f2076'))}${R(535, 246, 26, 34, c('#b8332c', '#82245a', '#2a1c62'))}
${R(518, 432, 262, 30, c('#fff6ea', '#ffe3c0', '#ffd76a'), 3)}${T(649, 456, 'FRENCH', 27, '#c7213f')}${awning(512, 464, 274, 9, c('#ffffff', '#ffd9d0', '#a79be8'), c('#e8304f', '#8a1650', '#381268'))}
${R(526, 512, 150, 66, pane, 3)}<g class="evening">${R(526, 512, 150, 66, LIT, 3)}</g><g clip-path="inset(0)"><g class="sway2"><svg x="566" y="512" width="70" height="66" viewBox="-35 -30 70 66">${PEOPLE.waiter}</svg></g></g>${R(520, 576, 162, 10, wood)}
<g class="door">${P('M704 602v-84q31-26 62 0v84z', '#fff1b8')}${P('M704 602v-84q31-26 62 0v84z', c('#1a9a8a', '#5a3398', '#3a2fa0'), 'class="leaf"')}</g></g></a>
${[[536, 'colette'], [628, 'neighbor'], [720, 'waiter']].map(([x, who]) => knock(x, 350, 44, 62, who, c('#22b7a6', '#7a3fa6', '#33409e'))).join('')}
<a id="to-puzzles" href="puzzles.html" aria-label="Puzzles"><g class="house">${R(1010, 196, 6, 80, wood)}${layers}${P('M800 312L838 250 872 262 912 206 962 258 1004 240 1096 312z', c('#ff5c8a', '#a62c7c', '#3a1f7a'))}${P('M912 206L962 258 1004 240 1096 312H930z', c('#e63f74', '#8a2070', '#2f1868'))}${R(812, 310, 272, 292, c('#12a594', '#2f5f9e', '#25358e'))}${R(1044, 310, 40, 292, c('#0c8a80', '#274d8c', '#1c2a7a'))}
${R(826, 482, 136, 30, c('#fff6ea', '#ffe3c0', '#ffd76a'), 3)}${T(894, 506, 'PUZZLES', 27, '#0c5f77')}
<g class="door">${P('M978 602l12-56a30 30 0 1 1 48 0l12 56z', '#0a3f4f')}${P('M978 602l12-56a30 30 0 1 1 48 0l12 56z', c('#ffd23f', '#ffb84a', '#ffd76a'), 'class="leaf"')}</g>
${[['#e8304f', 846], ['#ffd23f', 880], ['#8f5be8', 914]].map(([f, x], i) => `<g transform="translate(${x} ${546 + i % 2 * 8})"><path d="M-14-14H-4C-8-24 8-24 4-14H14V-4C24-8 24 8 14 4V14H-14z" fill="${f}"/></g>`).join('')}${R(826, 566, 136, 8, wood)}</g></a>
${switches}
<g id="bakery">${R(1150, 366, 170, 236, c('#ff9fc0', '#d8507f', '#52308f'))}${P('M1138 368q97-92 194 0z', c('#fff6ea', '#ffc1b0', '#6a5ac8'))}${[1166, 1200, 1235, 1270, 1304].map((x, i) => O(x, 366 - [6, 26, 34, 26, 6][i], 7, ['#e8304f', '#ffd23f', '#19b5a5', '#8f5be8', '#ff8b3d'][i])).join('')}${awning(1146, 430, 178, 6, c('#ffffff', '#ffd9d0', '#a79be8'), c('#19b5a5', '#7a3a9a', '#3a45a8'))}${knock(1166, 482, 82, 72, 'bear')}${P('M1262 602v-116h44v116z', c('#7b3fe0', '#6a2a80', '#241a68'))}</g>
${lamp(488)}${lamp(1118)}</g>
<g class="deep" style="--deep:1.8">${R(-400, 600, 2400, 120, c('#6b3fd0', '#4a2178', '#1b1450'))}${R(-400, 600, 2400, 9, c('#8d63ea', '#6a358f', '#2c2270'))}
<g id="river">${P('M1356 600H2000V720H1300z', c('#2f9fe8', '#d8587a', '#26307f'))}<g class="ripple">${[[1410, 636], [1520, 660], [1470, 684], [1590, 632], [1380, 690]].map(([x, y]) => R(x, y, 60, 5, c('#8fdcff', '#ffb08a', '#5562c8'), 2)).join('')}</g><g class="boat"><g transform="translate(1486 588)"><g transform="translate(-6 -22) scale(1.15)">${HEADS.goose}</g><g transform="translate(-52 -20) scale(1.2)">${HEADS.fox}</g><path d="M-92-4H64L40 34H-66z" fill="#e8562a"/><path d="M-92-4H64L58 6H-85z" fill="#ff8b3d"/><path d="M44-34L92 44" stroke="#ffe3a9" stroke-width="6" stroke-linecap="round"/></g></g></g>
</g>
<g id="magpie"><g transform="scale(1.1)"><path class="wing" d="M-6-3C-12-40 2-54 20-50 14-34 14-18 10-3z" fill="#3a2f78"/><path d="M-22-2-56 6-24 8C-10 18 14 14 22 0 14-12-10-12-22-2z" fill="#171132"/><path d="M-6 6C4 12 16 8 20 1 10 0 0 0-6 6z" fill="#fff"/><circle cx="24" cy="-5" r="9" fill="#171132"/><circle cx="27" cy="-7" r="2.4" fill="#fff"/><path d="M32-7L46-3 32 0z" fill="#ffb02e"/><g transform="translate(48 8) scale(.8)">${THINGS.key}</g></g></g>
<g id="sign">${word('LEARNING', 506, 286, 238, 54)}${word('STUDIO', 800, 204, 192, 54, 1)}</g>
<g id="orb" role="slider" tabindex="0" aria-label="Time of day" aria-valuemin="0" aria-valuemax="100"><circle r="64" fill="transparent"/></g>
<g id="cat" role="button" tabindex="0" aria-label="The missing cat"><g id="catbody"><circle cy="-30" r="44" fill="transparent"/><path class="tail2" d="M16-6C44 2 50-26 36-38" fill="none" stroke="#e2701c" stroke-width="9" stroke-linecap="round"/><path d="M-20 0C-28-30-14-48 0-48S28-30 20 0z" fill="#ff8f2e"/><path d="M0-46C10-46 12-28 9-10S-9 2-9-10-10-46 0-46z" fill="#ffe3bd"/><g transform="translate(0 -52)"><path d="M-19 0L-17-23-6-14H6L17-23 19 0z" fill="#ff8f2e"/><ellipse cy="1" rx="20" ry="16" fill="#ff8f2e"/><path d="M-4-15h2v8h-2zM2-15h2v8H2zM-10-13h2v6h-2zM8-13h2v6H8z" fill="#c95a12"/><circle cx="-7.5" cy="0" r="5.4" fill="#d9ff7a"/><circle cx="7.5" cy="0" r="5.4" fill="#d9ff7a"/><g id="pupils"><ellipse cx="-7.5" rx="2.2" ry="4.2" fill="#171132"/><ellipse cx="7.5" rx="2.2" ry="4.2" fill="#171132"/></g><path d="M-3 6H3L0 9z" fill="#e8304f"/></g></g></g>
<g id="says"></g>`;

// ---- The hour, from 0 at noon to 1 deep in the night
const SKY = [['#1fa9e0', '#7fdcea', '#fff0b0'], ['#4b2a8c', '#e8487c', '#ffb347'], ['#0b0f3c', '#26237c', '#6a45b8']], ORB = ['#ffd23f', '#ff6a3d', '#f1ebff'];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (three, t) => { const [a, b, k] = t < .5 ? [three[0], three[1], t * 2] : [three[1], three[2], t * 2 - 1]; return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k)))})`; };
let hour = 0, top = 0, left = 0, right = 1600;
function view() { const b = svg.getBoundingClientRect(), k = Math.max(b.width / 1600, b.height / 670); top = 670 - b.height / k; left = 800 - b.width / k / 2; right = 1600 - left; }
const orbAt = t => [lerp(left + 74, right - 74, t), lerp(224, Math.max(88, top + 62), Math.sin(Math.PI * clamp(t, .04, .96)))];
// The sun is drawn behind the roofs, but its handle lies on top of everything, so it can always be picked up
function setHour(t) {
  hour = clamp(t); paints.forEach((p, i) => svg.style.setProperty('--p' + i, mix(p, hour))); SKY[0].forEach((_, i) => svg.style.setProperty('--s' + i, mix(SKY.map(s => rgb(s[i])), hour)));
  svg.style.setProperty('--orb', mix(ORB.map(rgb), hour)); svg.style.setProperty('--dark', clamp((hour - .42) * 2.6)); svg.style.setProperty('--stars', clamp((hour - .5) * 2.4)); svg.style.setProperty('--moon', clamp((hour - .62) * 4));
  document.body.style.setProperty('--street', mix(['#6b3fd0', '#4a2178', '#1b1450'].map(rgb), hour)); svg.classList.toggle('night', hour > .46);
  const orb = $('#orb'), [x, y] = orbAt(hour); for (const o of [orb, $('#disc')]) o.setAttribute('transform', `translate(${x} ${y})`); orb.setAttribute('aria-valuenow', Math.round(hour * 100)); orb.setAttribute('aria-valuetext', hour < .35 ? 'day' : hour < .65 ? 'evening' : 'night');
}
let ride = 0; // an animation in progress; touching anything stops it
function glideTo(t, ms) { const from = hour, id = ++ride; if (still) return setHour(t); const t0 = performance.now(), go = now => { if (id !== ride) return; const k = clamp((now - t0) / ms), e = k * k * (3 - 2 * k); setHour(lerp(from, t, e)); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }
const place = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
const orb = $('#orb'); let grab = null, moved = 0;
orb.addEventListener('pointerdown', e => { ride++; grab = place(e).x - orbAt(hour)[0]; moved = 0; orb.setPointerCapture(e.pointerId); orb.classList.add('held'); });
orb.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // or a finger would scroll the page instead
orb.addEventListener('pointermove', e => { if (grab === null) return; const x = place(e).x - grab; moved += Math.abs(e.movementX || 1); setHour((x - left - 74) / (right - left - 148)); });
for (const type of ['pointerup', 'pointercancel']) orb.addEventListener(type, () => { if (grab === null) return; grab = null; orb.classList.remove('held'); if (moved < 4) glideTo(hour < .5 ? .85 : .08, 2400); });
orb.addEventListener('keydown', e => { const d = { ArrowRight: .06, ArrowUp: .06, ArrowLeft: -.06, ArrowDown: -.06 }[e.key]; if (d) { e.preventDefault(); ride++; setHour(hour + d); } });

// ---- Speech, always with the English under the French
let quiet;
function say(x, y, fr, en) {
  const w = Math.max(fr.length * 13, en.length * 9.6) + 34, cx = clamp(x, left + w / 2 + 8, right - w / 2 - 8), by = Math.max(y, top + 84), g = $('#says');
  g.innerHTML = `<g class="pop">${P(`M${cx - w / 2 + 14} ${by - 74}h${w - 28}q14 0 14 14v32q0 14-14 14H${x + 12}L${x} ${by}L${x - 12} ${by - 14}H${cx - w / 2 + 14}q-14 0-14-14v-32q0-14 14-14z`, '#fff')}${T(cx, by - 48, fr, 23, '#1b1450', 'lang="fr" style="font-family:Nunito;font-weight:900"')}${T(cx, by - 27, en, 17, '#5b4a9a', 'style="font-family:Nunito;font-weight:700"')}</g>`;
  g.querySelector('.pop').style.transformOrigin = `${x}px ${by}px`; clearTimeout(quiet); quiet = setTimeout(() => { g.innerHTML = ''; }, 3000);
}
const press = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); };
const HELLO = [[['Bonjour !', 'Hello!'], ['Bonne journée !', 'Have a good day!'], ['Il fait beau !', 'It’s nice out!']], [['Bonsoir !', 'Good evening!'], ['Bonne soirée !', 'Have a good evening!'], ['À table !', 'Dinner’s ready!']], [['Bonne nuit !', 'Good night!'], ['Chut !', 'Shh!'], ['Je dors.', 'I’m sleeping.']]];
let turn = 0;
for (const w of svg.querySelectorAll('.knock')) press(w, () => { const was = w.classList.contains('open'); for (const o of svg.querySelectorAll('.knock.open')) o.classList.remove('open'); if (was) return; w.classList.add('open'); const b = w.querySelector('rect'), [fr, en] = HELLO[hour < .35 ? 0 : hour < .68 ? 1 : 2][turn++ % 3]; say(+b.getAttribute('x') + b.getAttribute('width') / 2, +b.getAttribute('y') - 2, fr, en); });
const sw = [...svg.querySelectorAll('.switch')];
sw.forEach((el, i) => press(el, () => { const lit = el.classList.contains('on') || cells[i].on && svg.classList.contains('night') && !el.classList.contains('off'), on = !lit; el.classList.toggle('on', on); el.classList.toggle('off', lit); el.classList.toggle('peek', on); setTimeout(() => el.classList.remove('peek'), 1500); }));
sw.forEach((el, i) => { el.classList.toggle('heart', cells[i].on); el.style.setProperty('--i', (i * 7) % 25); });

// ---- The missing cat. It watches the pointer, and leaves when you get to it.
const PERCH = [[656, 199, .95], [548, 199, .95], [868, 153, .95], [745, 604, 1.15], [860, 484, .85], [650, 434, .85], [383, 330, 1], [165, 278, 1], [1235, 324, 1], [1118, 384, .8], [488, 384, .8], [1440, 586, 1]], cat = $('#cat'), body = $('#catbody');
let at = 0, leaping = false; const put = ([x, y, k]) => cat.setAttribute('transform', `translate(${x} ${y}) scale(${k})`);
function leap() {
  if (leaping) return; const seen = PERCH.map((p, i) => i).filter(i => i !== at && PERCH[i][0] > left + 40 && PERCH[i][0] < right - 40 && PERCH[i][1] > top + 90), next = pick(seen), a = PERCH[at], b = PERCH[next]; at = next;
  if (still) return put(b); leaping = true; const t0 = performance.now(), ms = 420 + Math.hypot(a[0] - b[0], a[1] - b[1]) * .9, high = 70 + Math.abs(a[0] - b[0]) * .18; body.classList.add('air'); body.style.setProperty('--lean', b[0] < a[0] ? '-16deg' : '16deg');
  requestAnimationFrame(function go(now) { const k = clamp((now - t0) / ms); put([lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(Math.PI * k) * high, lerp(a[2], b[2], k)]); if (k < 1) return requestAnimationFrame(go); leaping = false; body.classList.remove('air'); body.classList.add('land'); setTimeout(() => body.classList.remove('land'), 350); });
}
press(cat, () => { if (leaping) return; const [x, y, k] = PERCH[at]; say(x, y - 78 * k, ...pick([['Miaou.', 'Meow.'], ['Attrape-moi !', 'Catch me!'], ['Pas ici !', 'Not here!']])); setTimeout(leap, 500); });
$('#street').addEventListener('pointermove', e => { const p = place(e), [x, y] = PERCH[at], d = Math.hypot(p.x - x, p.y - y + 52) || 1; $('#pupils').setAttribute('transform', `translate(${(p.x - x) / d * 2.6} ${(p.y - y + 52) / d * 1.6})`); if (e.pointerType === 'mouse' && !still) svg.style.setProperty('--look', (p.x - 800) / -800); });

// ---- Now and then the magpie flies past with somebody's key
const fly = () => { const m = $('#magpie'); m.classList.remove('fly'); m.getBoundingClientRect(); m.style.setProperty('--y', `${Math.max(150, top + 70) + Math.random() * 90}px`); m.classList.add('fly'); setTimeout(fly, 16000 + Math.random() * 9000); };
view(); put(PERCH[at]); addEventListener('resize', () => { view(); setHour(hour); });
// Dusk, with the sun clear of the sign: right of it on a wide street, above it on a narrow one
const rest = () => right - left > 1200 ? .7 : .6;
setHour(still ? rest() : .06);
if (!still) { setTimeout(() => { if (!ride) glideTo(rest(), 5200); }, 900); setTimeout(fly, 7000); }
}
