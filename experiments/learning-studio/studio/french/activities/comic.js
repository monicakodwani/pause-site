// A conversation that draws itself as a comic. Any panel can be reopened.
ACTIVITIES.comic = (el, s, api) => {
  el.append(h(`<div><p class="intro">${s.intro}</p><div class="strip"></div></div>`));
  $(el, '.intro').after(PART.starters(s.starters));
  const strip = $(el, '.strip'), path = [];
  const bg = { busy: '#3cc6ea', cold: '#5b7fe8', warm: '#ffcf33', shock: '#ff8b3d', laugh: '#ff7fae', happy: '#4fd694' };
  // Each mood gets its own camera angle
  const FRAME = { shock: 'translate(10 12) scale(1.32)', cold: 'translate(28 26) scale(1.12)', laugh: 'translate(52 70) rotate(-9) scale(.9)', busy: 'translate(14 66) scale(.76)', happy: 'translate(78 46) rotate(5) scale(.84)' };
  const cafe = m => `<g opacity=".95">${ART.P('M0 0h300v44H0z', '#e8304f')}${[0, 2, 4, 6, 8].map(i => ART.P(`M${i * 34} 0h34v44q-17 14-34 0z`, i % 4 ? '#fff' : '#fff')).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ART.F(`M${i * 34} 40h34v6q-17 18-34 0z`, i % 2 ? '#e8304f' : '#fff')).join('')}</g><g transform="${FRAME[m] || 'translate(66 48) scale(.86)'}">${ART.person('serveur', m)}</g>${ART.F('M-6 196h312v40H-6z', '#8a4a2b')}`;
  const props = k => ({ c: `<g transform="translate(216 158) scale(.5)">${ART.F('M10 30H80C80 66 66 78 46 78S10 66 10 30z', '#fff')}${ART.L('M80 40q22-2 18 12q-4 10-24 6')}${ART.L('M34 18q-7-9 0-18M56 18q-7-9 0-18', '#fff', 5)}</g>`, e: `<g transform="translate(20 134) scale(.76)">${ART.thing.saumon}</g>`, a: `<g transform="translate(222 150) scale(.5)">${ART.F('M14 8h44l-6 60q-16 8-32 0z', '#dff6ff')}</g>` }[k] || '');
  const panel = (key, mine) => {
    const b = s.beats[key], i = path.length; path.push(key);
    const p = h(`<article class="panel" style="--p:${bg[b.mood]}"><svg viewBox="0 0 300 230" aria-hidden="true">${cafe(b.mood)}${props(key)}${key === 'e' ? `<g transform="translate(250 214) scale(.5)">${CAT.sit({ ...state.cat, mood: 'smug' })}</g>` : ''}</svg><div class="talk"></div></article>`);
    const t = $(p, '.talk');
    if (mine) t.append(PART.bubble(mine[0], mine[1], 'me'));
    if (b.fr) t.append(PART.bubble(b.fr, b.en));
    if (b.narration) t.append(h(`<p class="cap">${esc(b.narration)}</p>`));
    const back = h('<button class="rewind" hidden>Answer differently</button>'); back.onclick = () => { $$(strip, '.panel').slice(i).forEach(x => x.remove()); path.length = i; $(el, '.finish')?.remove(); panel(key, mine); };
    $$(strip, '.opts').forEach(o => o.remove()); $$(strip, '.rewind').forEach(r => { r.hidden = false; });
    if (b.choices.length) { const o = h('<div class="opts"></div>'); b.choices.forEach(c => { const x = h('<button lang="fr"></button>'); x.innerHTML = rich(c[0]) + tr(c[1]); x.onclick = () => { panel(c[2], c); speak(say(c[0])); }; o.append(x); }); p.append(o); }
    p.append(back); strip.append(p); PART.pop(p); if (i) p.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
    if (!b.choices.length) { back.hidden = false; el.firstElementChild.append(PART.finish(api, s.end)); }
  };
  panel(s.start);
};
