// Le petit théâtre: three acts on one stage. The words are in curricula/french/stories/le-petit-theatre.json and the drawings in theatre-art.js.
const THEATRE = (() => {
  const T = window.LESSONS['le-petit-theatre'], { at, cls } = PUPPET, X = { moi: 104, toi: 266, elle: 420, lui: 566 }, mine = state.stage;
  const ORDER = T.cast.map(c => c.id), cast = id => T.cast.find(c => c.id === id), move = id => T.moves.find(m => m.id === id), names = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;

  // ---- who is lit decides the pronoun: with me it is nous, with you it is vous
  const person = who => { const n = who.length, me = who.includes('moi'), you = who.includes('toi'); return me ? (n > 1 ? { i: 3, fr: 'nous', en: 'we', be: 'are' } : { i: 0, fr: 'je', en: 'I', be: 'am' }) : you ? (n > 1 ? { i: 4, fr: 'vous', en: n > 2 ? 'you three' : 'you two', be: 'are' } : { i: 1, fr: 'tu', en: 'you', be: 'are' }) : n > 1 ? { i: 5, fr: 'ils', en: 'they', be: 'are' } : who[0] === 'elle' ? { i: 2, fr: 'elle', en: 'she', be: 'is' } : { i: 2, fr: 'il', en: 'he', be: 'is' }; };
  // The whole line, in French and English. The verb's forms come from the curriculum.
  const lineFor = ({ who, move: id, time }) => {
    const m = move(id), p = person(who); let form = T.forms[m.verb][time][p.i].split(' / ')[0]; if (p.fr === 'elle') form = form.replace(/^il /, 'elle ');
    if (m.verb === 'aller' && time === 'compound_past') form = form.replace(/all\S*$/, `all${who.every(w => w === 'moi' || w === 'elle') ? 'ée' : 'é'}${who.length > 1 ? 's' : ''}`);
    const cut = form.startsWith("j'") ? 2 : form.indexOf(' ') + 1, said = `${form}${m.rest ? ` ${m.rest}` : ''}`, e = m.english, be = e.en.startsWith('be '), one = p.i === 2, rest = e.en.replace(/^be /, '');
    const en = time === 'near_future' ? `${p.en} ${p.be} going to ${e.en}` : time === 'present' ? (be || e.now ? `${p.en} ${p.be} ${e.now || rest}` : `${p.en} ${one ? e.en.replace(/^\w+/, '$&s') : e.en}`) : be ? `${p.en} ${p.i === 0 || one ? 'was' : 'were'} ${rest}` : `${p.en} ${e.past}`;
    return { fr: `${cap(said)}.`, html: `<span class="pro">${esc(cap(form.slice(0, cut)))}</span><b class="vb2">${esc(form.slice(cut))}</b>${m.rest ? ` ${esc(m.rest)}` : ''}.`, en: `${cap(en)}.`, p };
  };
  const same = (a, b) => a.length === b.length && a.every(x => b.includes(x)), sorted = l => ORDER.filter(x => l.includes(x));

  // ---- the stage for the four puppets
  const frame = (inside, label) => `<svg class="set" viewBox="0 0 760 500" role="group" aria-label="${label}">${inside}</svg>`;
  const scenery = time => PUPPET.SET[time]();
  const four = (s, tap) => {
    const cat = s.move === 'chercher' && s.who.length ? '' : `<g class="stagecat">${at(690, 436, PUPPET.cat(s.move === 'parler' && s.who.length ? 'smug' : s.move === 'faim' ? 'calm' : 'happy', .6))}</g>`;
    return cat + ORDER.map(id => {
      const lit = s.who.includes(id), pose = lit ? PUPPET.ACT[s.move](id) : { arms: [14, 14], cls: 'idle' }, c = cast(id);
      if (lit && s.move === 'chercher' && id === s.who[0]) pose.hat = (pose.hat || '') + at(0, -40, PUPPET.cat('smug', .42));
      return `<g class="actor${lit ? ' lit' : ''}" ${tap ? `data-who="${id}" tabindex="0" role="button" aria-pressed="${lit}" aria-label="${c.name}, ${c.en}"` : ''} transform="translate(${X[id]} 430)">${tap ? '<rect x="-76" y="-300" width="152" height="372" fill="transparent"/>' : ''}${lit ? '<path class="beam" d="M-24-440H24L78 6Q0 26-78 6z"/>' : ''}<ellipse class="pool2" cx="0" cy="4" rx="${lit ? 74 : 46}" ry="${lit ? 15 : 9}"/><g class="paper">${PUPPET.draw(id, pose)}</g>${tap ? `<g class="tagname"><rect x="-66" y="22" width="132" height="44" rx="10"/><text y="53" text-anchor="middle">${c.fr} <tspan>${c.en}</tspan></text></g>` : ''}</g>`;
    }).join('');
  };
  const sign = t => { const x = T.times.find(y => y.id === t); return `<g class="hung">${at(662, 0, `<path d="M-52-10V34M52-10V34" stroke="${INK}" stroke-width="4"/><rect x="-84" y="32" width="168" height="62" rx="10" fill="#fff8d1" stroke="${INK}" stroke-width="4"/><text y="60" text-anchor="middle" font-size="25" font-family="Grandstander" font-weight="800" fill="${INK}">${x.fr}</text><text y="83" text-anchor="middle" font-size="19" font-family="Nunito" font-weight="700" fill="#5a5177">${x.en}</text>`)}</g>`; };
  const icon = id => `<svg viewBox="-92 -300 184 322" aria-hidden="true">${PUPPET.draw('lui', PUPPET.ACT[id]('lui'))}</svg>`;

  // ==== Act 1. Light people up, give them something to do, and read what you made.
  const rehearsal = el => {
    const s = { who: ['lui'], move: 'cuisine', time: 'present' }, R = T.director.requests; let k = Math.min(mine.asked || 0, R.length);
    const everyLine = T.moves.flatMap(m => T.times.flatMap(t => [['moi'], ['toi'], ['elle'], ['lui'], ['moi', 'toi'], ['toi', 'elle', 'lui'], ['elle', 'lui']].map(who => lineFor({ who, move: m.id, time: t.id })))), longFr = widest(everyLine.map(x => x.fr)), longEn = widest(everyLine.map(x => x.en));
    el.append(h(`<div class="act one"><div class="house"><div class="stagebox">${frame('<g class="back"></g><g class="players"></g><g class="signs"></g>', 'The stage. Tap the actors to light them up.')}</div>
      <div class="sum" aria-live="polite"></div>
      <div class="caption"><p class="big" lang="fr"></p><p class="gl"></p></div></div>
      <div class="desk"><div class="boss"><svg viewBox="0 0 200 200" aria-hidden="true"></svg><div class="wants" role="status"></div></div>
      <div class="when" role="group" aria-label="When">${T.times.map(t => `<button data-t="${t.id}"><b lang="fr">${t.fr}</b><small>${t.en}</small></button>`).join('')}</div>
      <div class="ropes" role="group" aria-label="What they do">${T.moves.map(m => `<button data-m="${m.id}">${icon(m.id)}<span><b lang="fr">${m.fr}</b><small>${m.english.en.replace(/^be /, 'to be ')}</small></span></button>`).join('')}</div>
      <div class="row keep"><button class="also" data-keep>Keep this line for my play</button><span class="say" role="status"></span></div><p class="aside"></p></div></div>`));
    const boss = mood => { $(el, '.boss svg').innerHTML = ART.person('bravo', mood); };
    const ask = (reply = '') => {
      const q = R[k]; $(el, '.wants').innerHTML = q ? `<p class="from">Madame Bravo wants:</p><p class="goal">${q.ask}</p><p class="reply">${reply || `Request ${k + 1} of ${R.length}. Tap an actor, a time, and something to do.`}</p>` : `<p class="from">Madame Bravo</p><p class="goal">${reply ? 'That was the last one!' : 'No more requests.'}</p><p class="reply">${reply ? `${reply} ` : ''}${T.director.end} Stay as long as you like, or <a href="#theatre/pieces">go on to the plays</a>.</p>`;
    };
    const draw = (loud, what) => {
      const none = !s.who.length, x = none ? null : lineFor(s);
      if (what !== 'who') { $(el, '.back').innerHTML = scenery(s.time); $(el, '.signs').innerHTML = sign(s.time); }
      $(el, '.players').innerHTML = four(s, true); $(el, '.players').setAttribute('class', `players t-${s.time}`);
      $(el, '.sum').innerHTML = none ? '<p>Tap somebody to light them up.</p>' : `<p>${s.who.map(w => `<i lang="fr">${cast(w).fr}</i>`).join(' + ')} = <b lang="fr">${x.p.fr}</b> <span>${x.p.en}</span></p>`;
      $(el, '.caption .big').innerHTML = PART.steady(none ? '…' : x.html, longFr); $(el, '.caption .gl').innerHTML = PART.steady(none ? '' : esc(x.en), longEn);
      $$(el, '[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === s.time)); $$(el, '[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === s.move));
      $(el, '.aside').innerHTML = PART.steady(esc(move(s.move).note || ''), widest(T.moves.map(m => m.note || ''))); $(el, '[data-keep]').disabled = none; $(el, '.keep .say').textContent = '';
      if (loud && x) speak(x.fr);
      const q = R[k]; if (!q || none || !loud) return;
      if (same(s.who, q.who) && s.move === q.move && s.time === q.time) {
        k++; mine.asked = k; save(); boss('laugh'); el.classList.add('cheer'); setTimeout(() => el.classList.remove('cheer'), 900); ask(`<b lang="fr">${esc(q.fr)}</b> ${esc(q.en)}`); if (matchMedia('(max-width:900px)').matches) setTimeout(() => { if (el.isConnected) scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); }, still() ? 0 : 1100);
      } else { boss('cold'); const right = [same(s.who, q.who) && 'the right people', s.move === q.move && 'the right thing', s.time === q.time && 'the right time'].filter(Boolean); ask(right.length ? `So far: ${names(right)}.` : ''); }
    };
    const tap = id => { s.who = sorted(s.who.includes(id) ? s.who.filter(x => x !== id) : [...s.who, id]); draw(true, 'who'); $(el, `[data-who=${id}]`).focus({ preventScroll: true }); };
    $(el, '.players').addEventListener('click', e => { const a = e.target.closest('[data-who]'); if (a) tap(a.dataset.who); });
    $(el, '.players').addEventListener('keydown', e => { const a = e.target.closest('[data-who]'); if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(a.dataset.who); } });
    $(el, '.when').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { s.time = b.dataset.t; draw(true); } };
    $(el, '.ropes').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { s.move = b.dataset.m; draw(true, 'who'); } };
    $(el, '.caption').append(PART.hear(() => s.who.length ? lineFor(s).fr : ''));
    $(el, '[data-keep]').onclick = () => { const l = mine.script || []; if (l.length >= 6) { $(el, '.keep .say').textContent = 'Your play is full. It has six lines.'; return; } mine.script = [...l, { ...s }]; save(); $(el, '.keep .say').textContent = `Kept. Your play has ${l.length + 1} ${l.length ? 'lines' : 'line'}.`; };
    boss('warm'); ask(); draw(false);
  };

  // ==== Act 2. Hector has forgotten everything. Whisper him a line and see where it takes the play.
  const POSTER = { rencontre: '#ff7fae', boulangerie: '#ffcf33', gare: '#3cc6ea', hotel: '#4fd694', medecin: '#ff8b3d' }, slips = (play, i) => play.scenes[i].lines, gags = play => play.scenes.flatMap((x, i) => x.lines.map((l, j) => [`${play.id}-${i}-${j}`, l])).filter(([, l]) => !l.ok).map(([id]) => id);
  const plays = el => {
    el.append(h(`<div class="act bill"><p class="intro">Hector is on stage, and he has forgotten every line. You are in the little box below, whispering. He will say <b>anything</b> you give him.</p><div class="posters">${T.plays.map(p => { const all = gags(p), seen = all.filter(id => mine.gags?.[id]).length; return `<button data-p="${p.id}" style="--c:${POSTER[p.id]}"><svg viewBox="0 130 760 330" aria-hidden="true">${PUPPET.duo(p)}</svg><span><b lang="fr">${p.title}</b><small>${p.titleEn}</small><em>${p.about}</em><i>${mine.played?.[p.id] ? 'Played. ' : ''}${seen} of ${all.length} disasters seen</i></span></button>`; }).join('')}</div></div>`));
    $(el, '.posters').onclick = e => { const b = e.target.closest('[data-p]'); if (b) location.hash = `theatre/pieces/${b.dataset.p}`; };
  };
  const play = (el, id) => {
    const p = T.plays.find(x => x.id === id); if (!p) return plays(el);
    let i = 0, bare2 = false; const partner = { odette: 'Odette', boulanger: 'The baker', agente: 'The clerk', receptionniste: 'The receptionist', docteure: 'The doctor' }[p.partner];
    el.append(h(`<div class="act two2"><div class="house"><div class="titles" aria-live="polite"><div class="them"></div><div class="him"></div></div><div class="stagebox">${frame('<g class="world"></g><g class="crowd"></g><g class="drapes"></g>', `The stage: ${p.titleEn}`)}</div></div><div class="desk box"><p class="ask2"></p><div class="slips"></div><p class="count"></p></div></div>`));
    const world = $(el, '.world'), them = $(el, '.them'), him = $(el, '.him'), hand = $(el, '.slips'), prompt = $(el, '.ask2'); $(el, '.crowd').innerHTML = PUPPET.crowd();
    const texts = p.scenes.flatMap(s => [[s.fr, s.en], ...s.lines.filter(l => l.back).map(l => [l.back, l.backEn])]), says = p.scenes.flatMap(s => s.lines.map(l => [l.fr, l.en]));
    const strip = (box, who, fr, en, all) => { box.innerHTML = `<small>${who}</small><p lang="fr">${PART.steady(esc(fr), widest(all.map(x => x[0])))}</p><p class="tr" lang="en">${PART.steady(esc(en), widest(all.map(x => x[1])))}</p>`; if (fr !== '…') box.append(PART.hear(fr)); };
    const mood = m => { el.classList.remove('laugh', 'clap'); if (m) { void el.offsetWidth; el.classList.add(m); } };
    // One button in the middle of the box, in place of the slips, so nothing around it moves
    const only = (label, go, more) => { hand.innerHTML = ''; hand.className = 'slips one1'; const b = h(`<button class="go">${label}</button>`); b.onclick = go; hand.append(b); if (more) hand.append(more); b.focus({ preventScroll: true }); };
    const scene = () => {
      const s = p.scenes[i]; mood(); world.innerHTML = PUPPET.duo(p); strip(them, partner, s.fr, s.en, texts); strip(him, 'Hector', '…', 'Um…', says); speak(s.fr); prompt.textContent = 'Psst! Whisper him a line:'; $(el, '.count').textContent = `Scene ${i + 1} of ${p.scenes.length}`;
      hand.className = `slips${bare2 ? ' bare' : ''}`; hand.innerHTML = slips(p, i).map((l, j) => `<button data-j="${j}"><b lang="fr">${esc(l.fr)}</b><small lang="en" class="${bare2 ? 'hid' : ''}">${esc(l.en)}</small></button>`).join('');
      $$(hand, 'button').forEach(b => { b.onclick = () => whisper(+b.dataset.j); });
    };
    const whisper = j => {
      const s = p.scenes[i], l = s.lines[j]; strip(him, 'Hector', l.fr, l.en, says); world.innerHTML = PUPPET.duo(p, l.gag || 'ok'); if (matchMedia('(max-width:900px)').matches) $(el, '.house').scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' });
      tell(l.back ? [l.fr, l.back] : [l.fr]);
      if (l.ok) { mood('clap'); prompt.textContent = s.note || 'The play goes on!'; only(i + 1 < p.scenes.length ? 'Next scene' : 'The last line', () => { i++; i < p.scenes.length ? scene() : bow(); }); }
      else { mood('laugh'); (mine.gags ??= {})[`${p.id}-${i}-${j}`] = 1; save(); setTimeout(() => { if (them.isConnected) strip(them, partner, l.back, l.backEn, texts); }, still() ? 0 : 900); prompt.textContent = 'Well. That is what you gave him.'; only('Try that scene again', scene); }
    };
    const bow = () => {
      (mine.played ??= {})[p.id] = 1; save(); world.innerHTML = PUPPET.duo(p, 'danse'); strip(them, partner, p.last, p.lastEn, [...texts, [p.last, p.lastEn]]); strip(him, 'Hector', 'Merci ! Merci !', 'Thank you! Thank you!', says); tell([p.last, 'Merci ! Merci !']); mood('clap');
      const all = gags(p), seen = all.filter(x => mine.gags?.[x]).length, n = T.plays[T.plays.indexOf(p) + 1]; prompt.textContent = seen < all.length ? `Applause! You saw ${seen} of its ${all.length} disasters.` : 'Applause! And you saw every disaster there is.'; $(el, '.count').textContent = 'The end';
      const more = h(`<div class="row"><button data-x="again">Play it again, with French slips only</button>${n ? '<button data-x="next">Next play</button>' : ''}<button data-x="all">All the plays</button><button data-x="own">Now make your own</button></div>`);
      more.onclick = e => { const x = e.target.dataset.x; if (x === 'again') { bare2 = true; i = 0; scene(); } else if (x) location.hash = x === 'next' ? `theatre/pieces/${n.id}` : x === 'own' ? 'theatre/ma-piece' : 'theatre/pieces'; };
      hand.className = 'slips one1'; hand.replaceChildren(more);
    };
    $(el, '.drapes').innerHTML = PUPPET.curtains(); requestAnimationFrame(() => $(el, '.drapes').classList.add('open')); scene();
  };

  // ==== Act 3. The learner's own play, made of lines kept from the rehearsal or dealt at random.
  const own = el => {
    let timer = 0; mine.script ??= []; const pick = l => l[Math.floor(Math.random() * l.length)];
    const random = () => { const last = mine.script.at(-1), m = pick(T.moves.filter(x => x.id !== last?.move)).id, n = 1 + Math.floor(Math.random() * 3); return { who: sorted([...ORDER].sort(() => Math.random() - .5).slice(0, n)), move: m, time: pick(T.times).id }; };
    el.append(h(`<div class="act own"><div class="house"><div class="stagebox">${frame('<g class="back"></g><g class="players"></g><g class="signs"></g><g class="crowd"></g><g class="drapes"></g>', 'The stage for your play')}</div><div class="caption"><p class="big" lang="fr"></p><p class="gl"></p></div></div>
      <div class="desk paper2"><label class="ttl">Your play is called <input id="playname" maxlength="40" autocomplete="off"></label><ol class="script"></ol><div class="row"><button class="go" data-a="play">Raise the curtain</button><button data-a="deal">Add a surprise line</button><button data-a="rehearse">Make a line in the rehearsal</button></div><div class="slot"></div></div></div>`), h('<div class="after3"></div>'));
    const curtain = () => { $(el, '.after3').replaceChildren(PART.finish({ done() {}, learned: () => TRAIL.learned('theatre'), nextButton: () => TRAIL.onward('theatre') }, TRAIL.T.finale)); $(el, '.after3').scrollIntoView({ block: 'end', behavior: still() ? 'auto' : 'smooth' }); };
    const name = $(el, '#playname'), title = () => name.value.trim() || 'Une journée très longue', show = (fr, en) => { $(el, '.caption .big').innerHTML = fr; $(el, '.caption .gl').textContent = en; };
    name.value = mine.name || ''; name.placeholder = 'Une journée très longue'; name.oninput = () => { mine.name = name.value; save(); rest(); };
    $(el, '.crowd').innerHTML = PUPPET.crowd(); $(el, '.drapes').innerHTML = PUPPET.curtains();
    const drapes = open => $(el, '.drapes').classList.toggle('open', open), rest = () => show(`« ${esc(title())} »`, mine.name ? `By you, in ${mine.script.length} ${mine.script.length === 1 ? 'line' : 'lines'}` : 'A very long day');
    const list = () => {
      $(el, '.script').innerHTML = mine.script.map((x, i) => { const l = lineFor(x), t = T.times.find(y => y.id === x.time); return `<li data-i="${i}"><small>${esc(names(x.who.map(w => cast(w).name)))}, <span lang="fr">${t.fr}</span></small><p><b lang="fr">${l.html}</b> <span class="tr">${esc(l.en)}</span></p><span class="tools3"><button data-up="${i}" aria-label="Move line ${i + 1} up"${i ? '' : ' disabled'}>↑</button><button data-cut="${i}" aria-label="Remove line ${i + 1}">✕</button></span></li>`; }).join('') || '<li class="empty">An empty page. Add a surprise line, or make one in the rehearsal and keep it.</li>';
      $(el, '[data-a=play]').disabled = !mine.script.length; $(el, '[data-a=deal]').disabled = mine.script.length >= 6;
    };
    const stop = () => { clearInterval(timer); timer = 0; hush(); $(el, '[data-a=play]').textContent = 'Raise the curtain'; el.classList.remove('clap', 'laugh'); drapes(false); $$(el, '.script li').forEach(x => x.classList.remove('on')); rest(); };
    const perform = () => {
      let i = -1; $(el, '[data-a=play]').textContent = 'Stop'; el.classList.remove('clap'); $(el, '.stagebox').scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
      const next = () => {
        if (!el.isConnected) return clearInterval(timer); i++; const x = mine.script[i];
        if (!x) { if (i === mine.script.length) { $(el, '.players').innerHTML = four({ who: ORDER, move: 'plage', time: 'present' }); el.classList.add('clap'); show('Fin !', 'The end! Everybody claps.'); speak('Fin !'); $$(el, '.script li').forEach(y => y.classList.remove('on')); return; } mine.finale = 1; state.seen.theatre = true; save(); stop(); curtain(); return; }
        const l = lineFor(x); $(el, '.back').innerHTML = scenery(x.time); $(el, '.signs').innerHTML = sign(x.time); $(el, '.players').innerHTML = four(x); $(el, '.players').setAttribute('class', `players t-${x.time}`); drapes(true); show(l.html, l.en); speak(l.fr);
        $$(el, '.script li').forEach((y, k) => y.classList.toggle('on', k === i));
      };
      next(); timer = setInterval(next, still() ? 700 : 3600);
    };
    $(el, '.desk').onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const { a, up, cut } = b.dataset;
      if (a === 'play') return timer ? stop() : perform(); if (a === 'rehearse') { location.hash = 'theatre'; return; } if (!a && up == null && cut == null) return;
      if (timer) stop(); if (a === 'deal') mine.script.push(random()); else if (up != null) mine.script.splice(+up - 1, 0, ...mine.script.splice(+up, 1)); else mine.script.splice(+cut, 1);
      save(); list(); rest();
    };
    $(el, '.slot').append((() => { const b = h('<span class="saver"><button>Save the script as a PDF</button> <span class="say" role="status"></span></span>'), say = $(b, '.say'); $(b, 'button').onclick = async () => { if (!mine.script.length) { say.textContent = 'Add a line first.'; return; } say.textContent = 'Drawing your page…'; try { say.textContent = await PRINT.saveSheet({ title: title(), sub: 'A play for four actors and a cat', file: 'my-play', groups: [{ rows: mine.script.map(x => { const l = lineFor(x); return [l.fr, l.en]; }) }] }) ? 'Ready to open and print.' : 'Not saved this time.'; } catch (err) { console.error(err); say.textContent = 'That did not work. Please try once more.'; } }; return b; })());
    if (!mine.script.length) for (let n = 0; n < 3; n++) mine.script.push(random());
    save(); $(el, '.back').innerHTML = scenery('present'); $(el, '.players').innerHTML = four({ who: [], move: 'dormir', time: 'present' }); list(); rest();
  };

  const ACTS = [['', 'Rehearsal', 'La répétition', rehearsal], ['pieces', 'The plays', 'Les pièces', (el, id) => id ? play(el, id) : plays(el)], ['ma-piece', 'My play', 'Ma pièce', own]];
  return {
    lineFor, name: ['Le théâtre', 'The theatre'],
    mount(main) {
      const [, act = '', id] = location.hash.slice(1).split('/'), a = ACTS.find(x => x[0] === act) || ACTS[0], el = h(`<div class="theatre"><nav class="acts" aria-label="Acts">${ACTS.map(([to, en, fr]) => `<a href="#theatre${to && `/${to}`}"${to === a[0] ? ' aria-current="page"' : ''}><b>${en}</b><small lang="fr">${fr}</small></a>`).join('')}</nav></div>`);
      main.append(el); a[3](el, id);
    },
  };
})();
