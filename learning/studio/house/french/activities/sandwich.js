// Contradict a lying parrot by closing two slices of bread around the right word.
ACTIVITIES.sandwich = (el, s, api) => {
  el.append(h(`<div class="jungle"><p class="intro">${s.intro}</p><div class="perch"><svg viewBox="0 0 200 224" aria-hidden="true"></svg><div class="liebox"></div></div><div class="board"></div><div class="under"></div></div>`));
  const bird = m => { $(el, '.perch svg').innerHTML = ART.parrot(m); }, board = $(el, '.board'), under = $(el, '.under'), box = $(el, '.liebox');
  const slice = (w, cls) => `<span class="slice ${cls}"><svg viewBox="-76 -30 152 52" aria-hidden="true">${ART.bread(0, 0, '')}</svg><b>${w}</b></span>`;
  let k = 0;
  const round = () => {
    const q = s.lies[k]; bird('liar'); under.innerHTML = '';
    const lie = q.tokens.join(' ') + ' !'; box.replaceChildren(PART.pop(PART.bubble(lie, q.lieEn)), PART.hear(() => say(lie)));
    board.innerHTML = `<div class="words" lang="fr">${q.tokens.map((t, i) => `<button data-i="${i}">${rich(t).replace(/^[A-Z]/, c => i ? c.toLowerCase() : c)}${tr(q.tokensEn[i])}</button>`).join('')}</div><p class="say" role="status">Tap the filling.</p><p class="count">${k + 1} of ${s.lies.length} lies</p>`;
    if (q.tokens.at(-1) === 'à Paris') $$(board, 'button').at(-1).firstChild.textContent = 'à Paris';
    const sayit = $(board, '.say');
    $$(board, '.words button').forEach(b => { b.onclick = () => {
      if (+b.dataset.i !== q.verb) { sayit.textContent = `${q.hint} The bread slides off « ${say(q.tokens[+b.dataset.i]).toLowerCase()} ».`; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; }
      const full = `${q.tokens[0]} ${q.ne}${q.ne === 'ne' ? ' ' : ''}${q.tokens[q.verb]} pas ${q.after.join(' ')}.`;
      $(board, '.words').innerHTML = `<span>${rich(q.tokens[0])}</span><span class="stack">${slice(q.ne, 'top')}<span class="fill">${q.tokens[q.verb]}</span>${slice('pas', 'bot')}</span><span>${q.after.map(t => rich(t).replace(/^./, c => /Paris/.test(t) ? c.toLowerCase() : c.toLowerCase())).join(' ')}</span>`;
      sayit.innerHTML = `<b lang="fr">${rich(full)}</b> ${esc(q.en)}${q.note ? `<br>${esc(q.note)}` : ''}`; bird('shock'); speak(say(full)); k++;
      const n = h(`<button class="go">${k < s.lies.length ? 'What else does Coco claim?' : 'Stare at Coco'}</button>`); n.onclick = k < s.lies.length ? round : confess; under.append(n); n.focus({ preventScroll: true });
    }; });
  };
  const confess = () => {
    bird('shock'); under.innerHTML = ''; box.replaceChildren(PART.pop(PART.bubble(s.confess, s.confessEn)), PART.hear(() => say(s.confess)));
    const d = s.dial; let seen = new Set();
    board.innerHTML = `<h2>${d.ask}</h2><div class="dial"><div class="dish"></div><div><div class="words" lang="fr"></div><p class="say" role="status"></p></div></div><div class="row slices">${d.options.map((o, i) => `<button data-i="${i}">${o.w}</button>`).join('')}</div>`;
    const set = i => { const o = d.options[i]; seen.add(i); $$(board, '.slices button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      $(board, '.words').innerHTML = `<span>${rich(d.stem[0])}</span><span class="stack">${slice('ne', 'top')}<span class="fill">mange</span>${slice(o.w, 'bot')}</span>${o.tail ? `<span>${o.tail}</span>` : ''}`; $(board, '.say').textContent = o.en;
      $(board, '.dish').innerHTML = `<svg viewBox="-120 -180 300 200" aria-hidden="true">${CAT.sit({ ...state.cat, mood: o.mood })}<ellipse cx="104" cy="4" rx="70" ry="12" fill="#fff" ${ART.K}/>${Array.from({ length: o.fish }, (_, n) => `<g transform="translate(62 ${-52 - n * 26}) scale(.8)">${ART.thing.saumon}</g>`).join('')}</svg>`;
      speak(say(`${d.stem[0]} ne mange ${o.w} ${o.tail}`)); if (seen.size === 3 && !$(under, '.finish')) under.append(PART.finish(api, 'Three slices tried. The big house is just down the street.')); };
    $(board, '.slices').onclick = e => { if (e.target.dataset.i) set(+e.target.dataset.i); }; set(0);
  };
  round();
};
