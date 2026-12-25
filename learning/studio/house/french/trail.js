// The way through the street: which stop comes next, the short walk between two stops, and what the learner can say so far.
// The order and the phrases are in curricula/french/stories/le-chemin.json.
const TRAIL = (() => {
  const T = window.LESSONS['le-chemin'], steps = T.steps, at = id => steps.findIndex(s => s.id === id), done = s => !!state.seen[s.id], low = t => t.charAt(0).toLowerCase() + t.slice(1);
  const placeEn = id => id === 'theatre' ? 'The theatre' : LESSON.stops.find(s => s.id === id).placeEn;
  const says = s => s.says.map(([fr, en]) => ({ fr: say(fr), en: say(en) }));
  const next = (after = -1) => steps.find((s, i) => i > after && !done(s)) || steps.find(s => !done(s));
  // Straight to the first stop, and by way of a short walk to the others
  const to = s => steps.some(x => x !== s && done(x)) ? `vers/${s.id}` : s.id;
  const list = s => { const ul = h('<ul class="says"></ul>'); says(s).forEach(p => { const li = h(`<li><span><b lang="fr">${esc(p.fr)}</b><small class="tr" lang="en">${esc(p.en)}</small></span></li>`); li.append(PART.hear(p.fr)); ul.append(li); }); return ul; };
  const onward = id => { const n = next(at(id)), b = h('<button class="go"></button>'); b.textContent = n ? `Carry on: ${low(placeEn(n.id))}` : 'Back to the street'; b.onclick = () => { location.hash = n ? to(n) : ''; }; return b; };

  // Everything learned so far, stop by stop. It grows with the street and can be printed.
  const sofar = () => {
    const mine = steps.filter(done), box = h(`<div class="ideabox mysays"><h2>What you can say so far</h2><div class="heaps">${mine.map(s => `<section><h3>You can ${esc(s.can)}</h3></section>`).join('')}</div><div class="row"><button data-pdf>Save it as a PDF</button><span class="say" role="status"></span></div></div>`);
    $$(box, 'section').forEach((x, i) => x.append(list(mine[i])));
    $(box, '[data-pdf]').onclick = async () => { const out = $(box, '.say'); out.textContent = 'Drawing your page…'; try { out.textContent = await PRINT.saveSheet({ title: 'What I can say', sub: 'From the street in Où est le chat ?', file: 'what-i-can-say', groups: mine.map(s => ({ title: `I can ${s.can}`, rows: says(s).map(p => [p.fr, p.en]) })) }) ? 'Ready to open and print.' : 'Not saved this time.'; } catch (err) { console.error(err); out.textContent = 'That did not work. Please try once more.'; } };
    openDialog(box);
  };

  // Three things from earlier stops come back on the way to a new one. Anything that was missed before comes first.
  const pack = i => {
    const all = steps.flatMap((s, k) => done(s) && k !== i ? says(s).map((p, j) => ({ ...p, id: `${s.id}-${j}`, k, j })) : []), stops = [...new Set(all.map(p => p.k))].sort((a, b) => (a < i ? i - a : 99 + a) - (b < i ? i - b : 99 + b)), out = [];
    const take = p => { if (p && out.length < 3 && !out.some(x => x.id === p.id)) out.push(p); };
    all.filter(p => state.trail.missed?.[p.id]).slice(0, 2).forEach(take);
    for (let r = 0; r < 3; r++) for (const k of [stops[0], stops[1], stops[2 + i % Math.max(1, stops.length - 2)]]) take(all.find(p => p.k === k && p.j === (i + k + r) % 3));
    return out.map(p => ({ ...p, options: all.filter(x => x.k === p.k).map(x => x.en).sort((a, b) => a.length - b.length || (a < b ? -1 : 1)) }));
  };
  const PAW = '<path d="M0 0c6 0 9 6 7.500 10s-4.500 2-7.500 2-6 1.500-7.500-2S-6 0 0 0z"/><circle cx="-9" cy="-1" r="3"/><circle cx="-3.600" cy="-7" r="3.300"/><circle cx="3.600" cy="-7" r="3.300"/><circle cx="9" cy="-1" r="3"/>';
  const SPOT = [250, 385, 520, 792];
  const walk = (main, id, house) => {
    const i = at(id), s = steps[i], cards = s ? pack(i) : []; if (!s) { location.hash = ''; return; } if (!cards.length) { location.replace(`#${id}`); return; }
    const from = steps.filter((x, k) => done(x) && k < i).at(-1) || steps.find(x => done(x) && x !== s), { O, F } = ART;
    const el = h(`<div class="walk"><svg class="lane" viewBox="0 0 900 330" aria-hidden="true"><path d="M-1200 330V170q150-80 300-20t300-20 300 10 300-20 300 14 300-24 300 20 300-20 300 10 300-20v230z" fill="#6fd3e8"/><path d="M-1200 262h3300v68H-1200z" fill="#5636b8"/><path d="M-1200 252h3300v14H-1200z" fill="#ffb347" stroke="${INK}" stroke-width="4"/>
      <g transform="translate(6 14) scale(.95)">${house(from.id)}</g>${F('M212 256V120h8v136z', '#5a5177') + O(216, 112, 13, '#ffe066')}${F('M664 256V120h8v136z', '#5a5177') + O(668, 112, 13, '#ffe066')}
      ${[0, 1, 2].map(k => `<g class="prints" data-k="${k}">${[0, 1, 2, 3].map(j => `<g transform="translate(${222 + k * 140 + j * 34} ${j % 2 ? 288 : 304}) rotate(90)">${PAW}</g>`).join('')}</g>`).join('')}
      <g class="cat"><g class="hopper"><g transform="scale(.62)">${CAT.sit({ ...state.cat, mood: 'smug' })}</g></g></g><g class="door" transform="translate(696 14) scale(.95)">${house(id)}</g></svg>
      <div class="wayside"><p class="bridge">${esc(s.bridge)}</p><p class="walkask">${esc(T.walk)}</p><div class="pick"></div></div></div>`);
    main.append(el); const card = $(el, '.pick'), move = k => { $(el, '.cat').style.transform = `translate(${SPOT[k]}px,252px)`; $$(el, '.prints').forEach((g, j) => g.classList.toggle('on', j < k)); }; let k = 0;
    const enter = label => { const b = h('<button class="go"></button>'); b.textContent = label; b.onclick = () => { location.hash = id; }; return b; };
    card.innerHTML = '<div class="phrase"><p class="big" lang="fr"></p></div><div class="opts"></div><div class="under"><p class="say" role="status"></p></div>'; const skip = enter(`Skip ahead to ${low(placeEn(id))}`); skip.className = 'skip'; $(card, '.under').append(skip);
    $(card, '.phrase').append(PART.hear(() => cards[Math.min(k, 2)].fr));
    const ask = () => {
      const q = cards[k]; $(card, '.big').innerHTML = PART.steady(esc(q.fr), widest(cards.map(x => x.fr))); $(card, '.say').textContent = `${k + 1} of ${cards.length}`;
      $(card, '.opts').innerHTML = q.options.map(o => `<button>${esc(o)}</button>`).join('');
      $$(card, '.opts button').forEach(b => { b.onclick = () => {
        if (b.textContent !== q.en) { b.classList.add('no'); const meant = says(steps[q.k]).find(p => p.en === b.textContent); $(card, '.say').innerHTML = `That would be <b lang="fr">${esc(meant.fr)}</b>`; (state.trail.missed ??= {})[q.id] = 1; b.dataset.no = 1; save(); return; }
        b.classList.add('right'); $$(card, '.opts button').forEach(x => { x.disabled = true; }); if (!$(card, '.opts [data-no]')) delete state.trail.missed?.[q.id]; save(); speak(q.fr); move(k + 1);
        if (k + 1 === cards.length) { el.classList.add('there'); $(card, '.say').textContent = 'And in it goes. After that cat!'; const b2 = enter(`Go in: ${low(placeEn(id))}`); skip.replaceWith(b2); b2.focus({ preventScroll: true }); return; }
        $(card, '.say').innerHTML = '<b lang="fr">Oui !</b> Yes!'; setTimeout(() => { if (!el.isConnected) return; k++; ask(); $(card, '.opts button').focus({ preventScroll: true }); }, still() ? 60 : 1100);
      }; });
    };
    move(0); ask();
  };

  return {
    steps, T, at, done, next, to, says, list, onward, sofar, walk, placeEn, low,
    count: () => steps.filter(done).length,
    // Goes inside the line that closes a stop
    learned(id) { const s = steps[at(id)], d = h(`<div class="learned"><h3>Now you can ${esc(s.can)}</h3></div>`); d.append(list(s)); return d; },
  };
})();
