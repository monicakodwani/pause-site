// Drag the cat; the sentence follows. Then the sentence leads and the cat follows.
ACTIVITIES.room = (el, s, api) => {
  const { F, L, O, R, P } = ART;
  const at = { 'sur-canape': [215, 306, .82], derriere: [120, 236, .8, 'back'], devant: [190, 505, 1], entre: [452, 432, .8], sur: [650, 262, .78], sous: [650, 436, .72], dans: [905, 432, .78, 'mid'], acote: [788, 500, .86] };
  el.append(h(`<div><div class="ask"><p class="intro">${s.intro}</p></div><div class="stage"><svg viewBox="0 0 1000 540" role="group" aria-label="A living room">
    ${P('M0 0h1000v400H0z', '#ff9fc0')}${P('M0 0h1000v400H0z', 'url(#paper)')}<defs><pattern id="paper" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M20 26q10-16 20 0q-10 16-20 0M60 66q10-16 20 0q-10 16-20 0" fill="#ff8ab2"/></pattern></defs>
    ${P('M0 392h1000v148H0z', '#7b4fe0')}${P('M0 392h1000v14H0z', '#fff')}${P('M160 540Q230 440 500 440T860 540z', '#ffcf33')}${P('M250 540Q310 466 500 466T760 540z', '#ff8b3d')}
    ${R(330, 44, 180, 200, '#fff', 4)}${P('M342 56h156v176H342z', '#7ddcf2')}${P('M342 232v-50l30-24 34 22 40-40 52 44v48z', '#3f79d8')}${L('M420 56v176M342 140h156', '#fff', 8)}
    ${F('M318 36h38q8 110-24 220h-20zM522 36h-38q-8 110 24 220h20z', '#3cc6ea')}${L('M306 34h228', INK, 8)}
    <g>${R(600, 60, 110, 84, '#ffcf33', 4)}${L('M614 128q20-40 40-14t42-34', '#e8304f', 6)}</g>
    <g class="layer back"></g>
    ${F('M36 268q0-46 46-46h212q46 0 46 46v120H36z', '#22b07d')}${F('M20 300q0-26 26-26t26 26v40h234v-40q0-26 26-26t26 26v98H20z', '#34cf97')}${F('M72 318h234v44H72z', '#22b07d')}${L('M189 318v44M44 398v18M336 398v18', INK, 5)}
    ${F('M522 340h72l-12 72h-48z', '#ff7f4f')}${F('M556 340C540 290 500 280 496 246C540 250 556 286 558 320C556 270 566 226 610 214C612 262 586 288 562 340z', '#25a35a')}
    <g class="layer mid"></g>
    ${F('M838 380H972V470H838z', '#e8993f')}${F('M838 380l-26 26v-6l26-46zM972 380l24 28 0-10-24-44z', '#f4b45f')}${L('M905 380v90', '#b86d22', 4)}
    ${L('M596 268L584 440M704 268l14 172', INK, 14)}${L('M596 268L584 440M704 268l14 172', '#e8993f', 6)}${F('M570 254h162v16H570z', '#ffb765')}
    <g class="layer front"></g><g class="mover" tabindex="0" role="slider" aria-label="The cat. Arrow keys move it around the room." aria-valuemin="1" aria-valuemax="8"></g>
  </svg></div><div class="beside"><div class="sentence"><p class="big" lang="fr" aria-live="polite"></p><p class="gloss tr"></p></div><div class="calls"></div></div></div>`));
  const svg = $(el, 'svg'), mover = $(el, '.mover'), big = $(el, '.big'), row = $(el, '.sentence');
  let spot = 'sur-canape', mode = 'free', call = 0, seen = new Set(), drag = false;
  const hooks = { 'sur-canape': 'sur' };
  const place = (x, y, k, layer = 'front', mood) => { mover.setAttribute('transform', `translate(${x} ${y}) scale(${k})`); if (mood) mover.innerHTML = CAT.sit({ ...state.cat, size: state.cat.size, mood }); const l = $(svg, `.layer.${layer}`); if (l !== mover.parentElement) { const had = document.activeElement === mover; l.append(mover); if (had) mover.focus(); } };
  const settle = id => {
    spot = id; const p = s.spots.find(x => x.id === id), [x, y, k, l] = at[id]; place(x, y, k, l, id === 'sous' ? 'smug' : id === 'dans' ? 'happy' : 'calm');
    big.innerHTML = `${rich('{Le|La} {chat|chatte}')} est <mark>${p.prep}</mark> ${p.rest}.`; $(el, '.gloss').textContent = `The cat is ${p.en}.`;
    mover.setAttribute('aria-valuenow', s.spots.indexOf(p) + 1); mover.setAttribute('aria-valuetext', say(`{Le|La} {chat|chatte} est ${p.prep} ${p.rest}`));
    seen.add(id); $(el, '.hook')?.remove();
    const c = LESSON.cards.find(c => c.id === (hooks[id] || id)); if (c && mode === 'free') row.after(h(`<figure class="hook">${ART.hook(c.id)}<figcaption><b>${c.fr}</b> ${tr(c.en)} ${esc(c.hook)}</figcaption></figure>`));
  };
  const nearest = (x, y) => s.spots.map(p => [Math.hypot(at[p.id][0] - x, (at[p.id][1] - 60 - y) * 1.1), p.id]).sort((a, b) => a[0] - b[0])[0][1];
  const pt = e => { const m = svg.getScreenCTM().inverse(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(m); };
  const live = e => { const p = pt(e), n = nearest(p.x, p.y); if (n !== spot) settle(n); place(Math.max(60, Math.min(940, p.x)), Math.max(150, Math.min(525, p.y + 70)), .92, 'front', 'shock'); };
  mover.addEventListener('pointerdown', e => { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); mover.focus({ preventScroll: true }); });
  mover.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // touch-action does nothing on parts of a drawing, so without this a finger scrolls the page instead
  svg.addEventListener('pointermove', e => { if (drag) live(e); });
  const drop = () => { if (!drag) return; drag = false; settle(spot); landed(); };
  svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop);
  svg.addEventListener('click', e => { if (mover.contains(e.target)) return; const p = pt(e); settle(nearest(p.x, p.y)); landed(); });
  mover.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const i = s.spots.findIndex(p => p.id === spot); settle(s.spots[(i + d + s.spots.length) % s.spots.length].id); offer(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); landed(); } };
  const calls = $(el, '.calls');
  const offer = () => { if (mode === 'free' && seen.size >= 4 && !$(calls, 'button')) calls.append(PART.pop(h(`<button class="go">The phone is ringing. Answer it</button>`))); };
  calls.onclick = e => { if (e.target.classList.contains('go')) { mode = 'calls'; $(el, '.hook')?.remove(); $(el, '.intro').textContent = s.swap; ring(); $(el, '.ask').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
  const ring = () => { calls.innerHTML = ''; $(el, '.phone')?.remove(); const c = s.calls[call]; const box = h(`<div class="phone"><svg viewBox="0 0 200 200" aria-hidden="true">${ART.person('colette', 'warm')}</svg></div>`); box.append(PART.bubble(c.say, c.en), PART.hear(c.say)); $(el, '.ask').append(PART.pop(box)); $(el, '.gloss').textContent = `The cat is ${s.spots.find(p => p.id === spot).en}.`; };
  const landed = () => {
    if (mode === 'free') { speak(big.textContent); return offer(); } if (mode !== 'calls') return;
    if (spot !== s.calls[call].spot) { $(el, '.gloss').textContent = `That is ${s.spots.find(p => p.id === spot).en}. Look at the little word again.`; return; }
    if (++call < s.calls.length) { mode = 'pause'; $(el, '.gloss').textContent = 'You checked. No cat here.'; setTimeout(() => { mode = 'calls'; ring(); }, 1100); return; }
    mode = 'done'; $(el, '.phone').remove(); mover.style.display = 'none'; big.textContent = 'La fenêtre est ouverte.'; $(el, '.gloss').textContent = 'The window is open.'; $(el, '.intro').textContent = ''; calls.append(PART.finish(api, s.end));
  };
  $(el, '.sentence').append(PART.hear(() => big.textContent)); settle(spot);
};
