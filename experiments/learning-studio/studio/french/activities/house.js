// A cutaway house. Moves write a diary in the past tense; later the lights go out and the house becomes the memory aid.
ACTIVITIES.house = (el, s, api) => {
  const { F, L, R, O, P } = ART, X = { rue: [70, 500], porte: [205, 500], cuisine: [440, 500], chambre: [420, 288], jardin: [800, 500], loin: [950, 398] };
  el.append(h(`<div><p class="intro">${s.intro}</p><div class="two wide"><div class="stage"><svg viewBox="0 0 1000 560" role="img" aria-label="A house with a kitchen downstairs, a bedroom upstairs and a garden">
    ${P('M0 0h1000v560H0z', '#ff8fae')}${O(860, 110, 56, '#ffcf33')}${P('M700 420Q800 300 1000 340V500H700z', '#7b4fe0')}${P('M0 420Q90 340 260 400V500H0z', '#7b4fe0')}${P('M0 494h1000v66H0z', '#34b97a')}${P('M905 560Q940 470 930 400h32q0 80 38 160z', '#ffe3bd')}
    ${F('M250 200H690V500H250z', '#fff3d6')}${P('M252 202h436v96H252z', '#a8e6ff')}${P('M252 300h436v198H252z', '#ffd9a0')}${F('M590 170V74h36v96z', '#ff8b3d')}${F('M220 208L470 60L720 208z', '#e8304f')}${L('M250 298H690', INK, 8)}
    ${F('M240 398h16v102h-16z', '#22b07d')}${F('M684 398h16v102h-16z', '#22b07d')}
    ${L('M560 498L640 302M584 498L664 302', '#a55a2a', 6)}${[0, 1, 2, 3, 4, 5].map(i => L(`M${567 + i * 14} ${478 - i * 33}h26`, '#a55a2a', 6)).join('')}
    ${R(276, 400, 92, 96, '#3cc6ea')}${L('M322 400v96M276 440h92')}${F('M286 400v-26h30v26z', '#fff')}<g class="cake" transform="translate(318 340) scale(.58)">${ART.thing.gateau}</g>
    ${R(286, 256, 110, 34, '#7b4fe0', 10)}${F('M278 232q0-10 12-10h6v70h-18z', '#a55a2a')}${F('M300 250q22-14 40 2v8h-40z', '#fff')}${R(500, 218, 54, 78, '#ff8b3d')}${L('M527 218v78')}
    ${F('M740 500q-20-60 20-66q30-30 52 0q42 2 24 66z', '#1f9d5c')}<g class="bug">${F('M880 330q-18-20-20 2q4 14 20 6q18 10 20-6q0-22-20-2z', '#ffcf33')}</g>
    <g class="mover"><g class="body"></g></g><rect class="veil" width="1000" height="560"/><g class="ghost"></g></svg></div>
    <div class="diary"><h2 lang="fr">Son journal ${tr("The cat's diary")}</h2><ol lang="fr"></ol></div></div><div class="ctl"></div><div class="more"></div></div>`));
  const mover = $(el, '.mover'), body = $(el, '.body'), ol = $(el, '.diary ol'), ctl = $(el, '.ctl'), more = $(el, '.more');
  let at = 'rue', log = [], busy = false, asked = false, dark = false;
  const small = () => ({ jardin: .72, loin: .3 }[at] || .72), put = () => { mover.style.transform = `translate(${X[at][0]}px,${X[at][1]}px) scale(${small()})`; };
  const pose = m => { body.innerHTML = CAT.sit({ ...state.cat, mood: m }); };
  const line = (id, full) => { const m = s.moves[id]; return `${rich('{Il|Elle}')} <i class="${m.aux}">${m.aux}</i> ${rich(m.fr).replace(/^./, c => c.toLowerCase())}${m.tail ? ` ${m.tail}` : ''}. ${tr(`{he|she} ${m.past}`)}`; };
  const plain = id => { const m = s.moves[id]; return say(`{Il|Elle} ${m.aux} ${m.fr} ${m.tail}`).trim(); };
  const act = async id => {
    const m = s.moves[id]; busy = true;
    if (m.from !== at) { at = m.from; mover.style.transition = 'none'; put(); void mover.getBoundingClientRect(); mover.style.transition = ''; }
    if (id === 'tomber') { pose('shock'); if (!still()) await body.animate([{ transform: 'none' }, { transform: 'translate(150px,-104px)', offset: .4, easing: 'ease-in' }, { transform: 'translate(150px,-104px) rotate(20deg)', offset: .55, easing: 'ease-in' }, { transform: 'translate(210px,-10px) rotate(180deg)', offset: .8 }, { transform: 'none' }], 1700).finished; }
    else if (id === 'manger') { pose('happy'); $(el, '.cake').style.opacity = 0; if (!still()) await body.animate([{ transform: 'none' }, { transform: 'translate(-90px,-60px)', offset: .5 }, { transform: 'none' }], 1000).finished; if (!dark) setTimeout(() => { $(el, '.cake').style.opacity = 1; }, 4000); }
    else if (id === 'dormir') { pose('sleep'); await wait(900); }
    else if (id === 'chasser') { pose('shock'); if (!still()) await body.animate([{ transform: 'none' }, { transform: 'translate(60px,-120px)' }, { transform: 'none' }, { transform: 'translate(90px,-140px)' }, { transform: 'none' }], 1200).finished; }
    else { pose('calm'); at = m.to; put(); await wait(850); }
    if (!still()) await wait(100); pose(id === 'dormir' ? 'sleep' : id === 'manger' ? 'happy' : 'calm'); busy = false;
  };
  const buttons = () => { ctl.innerHTML = `<div class="row moves">${Object.entries(s.moves).filter(([, m]) => m.from === at).map(([id, m]) => `<button data-m="${id}"><b lang="fr">${id}</b><small>${m.en}</small></button>`).join('')}</div>`; };
  const diary = () => { ol.innerHTML = log.slice(-7).map(id => `<li>${line(id)}</li>`).join('') || '<li class="none">…</li>'; };
  ctl.onclick = async e => {
    const id = e.target.closest('[data-m]')?.dataset.m; if (!id || busy) return;
    $$(ctl, 'button').forEach(b => { b.disabled = true; }); await act(id); log.push(id); diary(); speak(plain(id)); buttons(); $(ctl, 'button').focus({ preventScroll: true });
    if (!asked && log.length >= 5 && log.some(x => s.moves[x].aux === 'a')) { asked = true; const q = s.question, box = h(`<section class="why"><h2>${q.ask}</h2></section>`); box.append(PART.choices(q.options, () => { const f = h(`<div><p>${q.more}</p></div>`), g = h('<button class="go">Turn off the lights</button>'); g.onclick = lights; f.append(PART.flip(), g); box.append(f); })); more.append(PART.pop(box)); }
    else if (!asked && log.length === 5) more.innerHTML = '<p class="say">Try eating, sleeping or chasing something, too.</p>';
  };
  el.addEventListener('cat', () => { pose('calm'); diary(); });
  let r = 0;
  const lights = async () => { dark = true; log = []; ol.closest('.diary').hidden = true; el.classList.add('dark'); more.innerHTML = ''; ctl.innerHTML = ''; $(el, '.intro').textContent = s.dark.ask; el.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); round(); };
  const meaning = p => [...Object.values(s.moves).map(m => [m.fr, m.past]), ...s.dark.also].find(([fr]) => say(fr) === p)[1];
  const round = async () => {
    const q = s.dark.rounds[r], m = s.moves[q.move]; more.innerHTML = ''; ctl.innerHTML = ''; $(el, '.cake').style.opacity = 1; await act(q.move);
    const opts = [m.fr, ...q.distract].map(x => say(x)).sort((a, b) => a.localeCompare(b)); let aux = '', part = '';
    const box = h(`<div class="recall"><p class="goal" lang="en">${say(`{He|She} ${m.past}.`)}</p><p class="big" lang="fr">${rich('{Il|Elle}')} <i class="slot">…</i> <i class="slot">…</i>${m.tail ? ` ${m.tail}` : ''}.</p><div class="row" data-r="aux"><button>est</button><button>a</button></div><div class="row" data-r="part">${opts.map(o => `<button>${o}</button>`).join('')}</div><p class="say" role="status"></p><div class="row foot"><button class="again">Watch again</button></div></div>`);
    box.append(PART.hints([...s.dark.hints, `It starts « ${say('{Il|Elle}')} ${m.aux} ${say(m.fr).slice(0, 2)}… »`]));
    box.onclick = e => { const g = e.target.closest('[data-r]')?.dataset.r; if (e.target.className === 'again' && !busy) return act(q.move); if (!g || e.target.tagName !== 'BUTTON') return; if (g === 'aux') aux = e.target.textContent; else part = e.target.textContent; $$(e.target.parentElement, 'button').forEach(b => b.setAttribute('aria-pressed', b === e.target)); const sl = $$(box, '.slot'); sl[0].textContent = aux || '…'; sl[1].textContent = part || '…'; if (!aux || !part) return; const okA = aux === m.aux, okP = part === say(m.fr);
      if (!okA || !okP) { $(box, '.say').textContent = okP ? `The action is right. Is it est or a?` : okA ? `« ${aux} » is right, but ${part} means ${meaning(part)}.` : `Not yet: ${part} means ${meaning(part)}. Try again, or take a hint.`; return; }
      $(box, '.say').textContent = `Yes. ${plain(q.move)}. ${say(`{He|She} ${m.past}.`)}`; speak(plain(q.move)); $$(box, '[data-r] button').forEach(b => { b.disabled = true; }); $(box, '.hints').remove(); r++; const n = h(`<button class="go">${r < s.dark.rounds.length ? 'And then?' : 'Lights on'}</button>`); n.onclick = r < s.dark.rounds.length ? round : () => { el.classList.remove('dark'); ctl.innerHTML = ''; at = 'loin'; put(); $(el, '.intro').textContent = ''; more.replaceChildren(PART.finish(api, s.end)); }; $(box, '.foot').replaceChildren(n); n.focus({ preventScroll: true }); };
    ctl.append(box);
  };
  pose('calm'); put(); diary(); buttons();
};
