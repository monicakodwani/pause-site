// Make a poster; flip the noun and watch the describing words change.
ACTIVITIES.poster = (el, s, api) => {
  const W = LESSON.words, SEEN = 'Did you see the endings change? More below.';
  el.append(h(`<div class="two"><div><div class="sheet"></div></div><div class="make">
    <p class="intro">${s.intro}</p><div class="flipbox"></div>
    ${[['couleur', 'coat', 'La couleur', 'Color'], ['taille', 'size', 'La taille', 'Size'], ['trait', 'trait', 'Le caractère', 'Personality']].map(([k, key, t, en]) => `<fieldset><legend>${t} ${tr(en)}</legend><div class="row" data-k="${k}" data-key="${key}"></div></fieldset>`).join('')}
    <label class="name">Le nom <small class="tr">Name</small> <input id="nom" maxlength="18" autocomplete="off"></label><p class="nudge">${PART.steady(s.nudge, widest([s.nudge, SEEN]))}</p></div></div>`));
  const wake = h(`<section class="band wake" hidden><h2>${s.noticed}</h2><p>Tap a sleeping letter to wake it with an <b>e</b>.</p><div class="beds"></div></section>`);
  const bet = h(`<section class="band bet" hidden><h2>${s.predict.ask}</h2><div class="bets"></div></section>`);
  el.append(wake, bet);
  const nom = $(el, '#nom'); nom.value = state.cat.nom;
  const draw = () => {
    $$(el, '.row[data-k]').forEach(r => { r.innerHTML = W[r.dataset.k].map(w => `<button data-v="${w.id}" title="${w.en}" aria-pressed="${state.cat[r.dataset.key] === w.id}"><span lang="fr">${PART.steady(rich(`{${w.m}|${w.f}}`).replace(/^./, c => c.toLowerCase()), w.f)}</span><small>${w.en}</small></button>`).join(''); });
    $(el, '.sheet').innerHTML = `<h2>${rich('{Perdu|Perdue}')}</h2>${tr('Lost', 'p')}${CAT.svg({ ...state.cat, mood: { gentil: 'happy', curieux: 'calm', drole: 'smug', timide: 'sad' }[state.cat.trait] })}<h3>${esc(state.cat.nom)}</h3><div lang="fr">${s.lines.map((l, i) => `<p>${PART.steady(rich(l), longest(l))}</p><p class="tr" lang="en">${PART.steady(esc(say(s.linesEn[i])), longest(s.linesEn[i]))}</p>`).join('')}</div><i aria-hidden="true"></i>`;
    $(el, '.sheet').append(PART.hear(() => s.lines.map(l => say(l)).join(' ')));
  };
  $(el, '.flipbox').append(PART.flip());
  el.addEventListener('cat', () => { draw(); if (wake.hidden) { wake.hidden = false; $(el, '.nudge .steady>span').textContent = SEEN; } });
  $(el, '.make').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const r = b.parentElement, v = b.dataset.v; state.cat[r.dataset.key] = v; save(); draw(); $(r, `[data-v=${v}]`)?.focus(); });
  nom.oninput = () => { state.cat.nom = nom.value.trim() || 'Pamplemousse'; save(); draw(); };
  let up = 0;
  s.sleepers.forEach(w => {
    const b = h(`<button class="bed"><span class="w" lang="fr">${w.m.slice(0, -1)}<i>${w.asleep}</i><u></u></span><small>un chat ${w.m}: the ${w.asleep} is silent</small></button>`);
    b.onclick = () => { if (!b.classList.contains('up')) up++; b.classList.add('up'); $(b, 'u').textContent = w.f.slice(w.m.length); $(b, 'small').textContent = `une chatte ${w.f}: ${w.sound}`; speak(w.f); if (up === s.sleepers.length) bet.hidden = false; };
    $(wake, '.beds').append(b);
  });
  let right = 0;
  s.predict.items.forEach(q => {
    const c = h(`<div class="betcard"><p>un chat <b>${q.m}</b> <small>${q.en}</small></p><p class="big" lang="fr">une chatte ${q.stem}<b class="end">…</b></p><div class="row">${q.options.map(o => `<button data-o="${o}">${o === 'nothing' ? 'no change' : `+ ${o}`}</button>`).join('')}</div><p class="say" role="status"></p></div>`);
    c.onclick = e => { const o = e.target.dataset?.o; if (!o || c.dataset.ok) return; const ok = o === q.answer; $(c, '.end').textContent = o === 'nothing' ? '' : o; e.target.classList.add(ok ? 'right' : 'no'); $(c, '.say').textContent = ok ? q.why : `Une chatte ${q.stem}${o === 'nothing' ? '' : o}? Not quite. Try another ending.`; if (ok) { c.dataset.ok = 1; speak(`une chatte ${q.f}`); if (++right === s.predict.items.length) bet.append(PART.finish(api, 'The poster is ready. It is waiting in your notebook, too.')); } };
    $(bet, '.bets').append(c);
  });
  draw();
};
