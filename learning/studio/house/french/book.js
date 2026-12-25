// The bookshop: a picture book to read or listen to. Tap a word and the picture answers; tap the picture and it says its name.
const BOOK = (() => {
  const story = window.LESSONS['le-chat-et-la-lune'], { P, F, L, R, O } = ART;
  const text = l => l.words.map(w => say(w[0])).join(' ').replace(/ ([!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

  // ---- Pictures, 480 by 400. Parts in g() can be tapped and light up.
  const g = (id, body) => `<g class="pic" data-w="${id}">${body}</g>`, at = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
  const cat = (x, y, k, mood) => g('chat', at(x, y, k, CAT.sit({ ...state.cat, mood })));
  const moon = (x, y, r) => O(x, y, r, '#ffe066') + [[-.4, -.3, .2], [.3, .1, .26], [-.25, .45, .15], [.35, -.55, .12]].map(([a, b, c]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${c * r}" fill="#efb93c"/>`).join('');
  const sky = (c = '#2f36a8') => P('M0 0h480v400H0z', c), star = (x, y, r = 5) => P(`M${x} ${y - r * 2}l${r * .6} ${r * 1.4} ${r * 1.4} ${r * .6}-${r * 1.4} ${r * .6}-${r * .6} ${r * 1.4}-${r * .6}-${r * 1.4}-${r * 1.4}-${r * .6} ${r * 1.4}-${r * .6}z`, '#fff');
  const stars = list => list.map(([x, y, r]) => star(x, y, r)).join(''), some = stars([[40, 50], [120, 28, 4], [70, 140, 4], [200, 70], [440, 190, 4], [300, 30, 3]]);
  const houses = (y, c) => F(`M-6 400V${y}l50-44 50 44v30h60v-60h16v-20h18v20h20v60h70v-34l46-40 46 40v64h50v-90l40-34 40 34v230z`, c), glow = (x, y) => R(x, y, 18, 24, '#ffcf33', 2);
  const lamp = (x, y) => g('lampe', L(`M${x} ${y}V${y - 150}`, INK, 9) + F(`M${x - 18} ${y - 150}h36l-7-36h-22z`, '#ffe066') + F(`M${x - 16} ${y - 186}h32l-16-14z`, INK));
  const hanging = x => g('lampe', L(`M${x} 0v64`, INK, 5) + F(`M${x - 44} 96q4-36 44-36t44 36z`, '#ff5a5a') + F(`M${x - 13} 96a13 11 0 0 0 26 0z`, '#fff3b0'));
  const fromage = (x, y, k) => g('fromage', at(x, y, k, ART.thing.fromage));
  const table = (x, y, w) => g('table', L(`M${x + 24} ${y + 10}l-8 120M${x + w - 24} ${y + 10}l8 120`, INK, 15) + L(`M${x + 24} ${y + 10}l-8 120M${x + w - 24} ${y + 10}l8 120`, '#e8993f', 7) + F(`M${x} ${y}h${w}v18H${x}z`, '#ffb765'));
  const water = (y, c = '#2f8fff') => g('eau', F(`M-8 ${y}q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V410H-8z`, c) + [[60, 40], [330, 60], [180, 84]].map(([x, d]) => L(`M${x} ${y + d}q18-9 36 0t36 0`, '#a9ecf5', 5)).join(''));
  const pane = (x, y, w, k, moonAt) => g('fenetre', F(`M${x - 12} ${y - 12}h${w + 24}v${k + 24}h${-w - 24}z`, '#fff') + P(`M${x} ${y}h${w}v${k}h${-w}z`, '#2f36a8')) + g('ciel', P(`M${x} ${y}h${w}v${k}h${-w}z`, '#2f36a8') + star(x + 26, y + 34, 4) + star(x + w - 26, y + k - 50, 4) + star(x + 44, y + k - 34, 3)) + g('lune', moon(...moonAt)) + `<path d="M${x + w / 2} ${y}v${k}M${x} ${y + k / 2}h${w}" stroke="#fff" stroke-width="7"/><path d="M${x} ${y}h${w}v${k}h${-w}z" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const scene = {
    cover: () => g('ciel', sky('#4a34b0') + some) + g('lune', moon(240, 178, 150)) + F('M-8 408V350q120-50 250-40t246 34v64z', '#22b07d') + cat(240, 346, 1.25, 'calm'),
    fenetre: () => P('M0 0h480v400H0z', '#ff8b3d') + [30, 90, 150, 210, 270, 330, 390, 450].map(x => P(`M${x} 0h22v330h-22z`, '#ff9d58')).join('') + P('M0 330h480v70H0z', '#7b4fe0') + pane(150, 44, 220, 200, [310, 100, 32]) + F('M124 256h272v18H124z', '#fff') + g('lampe', F('M52 330h44l-8-14H60z', '#22b07d') + L('M74 316V214', INK, 7) + F('M38 214h72l-16-54H54z', '#ffe066')) + cat(222, 262, .98, 'calm'),
    ciel: () => g('ciel', sky() + `<rect width="480" height="400" fill="transparent"/>`) + g('etoile', stars([[52, 60, 7], [430, 70, 8], [80, 220, 6], [410, 250, 6], [140, 30, 5], [350, 24, 5]])) + g('lune', moon(240, 162, 118)) + g('nuage', at(18, 116, 1.15, ART.thing.nuage)) + cat(240, 470, 1.35, 'happy'),
    toit: () => g('ciel', sky() + some) + g('lune', moon(398, 72, 40)) + g('toit', F('M-10 408L190 236 390 408z', '#e8304f') + [270, 304, 338, 372].map((y, i) => L(`M${152 - i * 40} ${y}q12 14 24 0${'t24 0'.repeat(2 + i * 3)}`, '#a51d38', 4)).join('') + F('M282 330v-74h40v108z', '#ff8b3d') + F('M274 256h56v-16h-56z', '#c8612a')) + cat(190, 246, .95, 'sad'),
    rue: () => g('ciel', sky() + some) + g('maison', houses(170, '#7b4fe0') + [[34, 178], [210, 214], [300, 196], [420, 160]].map(([x, y]) => glow(x, y)).join('')) + g('rue', F('M-8 262h496v60H-8z', '#ff9fc0') + [40, 130, 220, 310, 400].map(x => L(`M${x} 264l-14 54`, '#d96f98', 4)).join('')) + lamp(64, 300) + water(326) + g('reflet', `<g opacity=".95">${moon(338, 366, 27)}</g>${L('M298 366h22M352 378h26', '#2f8fff', 6)}`) + cat(228, 312, .82, 'shock'),
    plouf: () => g('ciel', sky() + some) + g('lune', moon(404, 64, 36)) + g('chat', at(240, 330, 1.2, CAT.sit({ ...state.cat, mood: 'shock' }))) + water(262) + F('M96 270Q60 190 96 150Q112 210 150 240Q140 180 172 160Q176 230 196 266zM384 270Q420 190 384 150Q368 210 330 240Q340 180 308 160Q304 230 284 266z', '#a9ecf5') + [[70, 120], [140, 100], [350, 108], [418, 140], [44, 180], [440, 200]].map(([x, y]) => F(`M${x} ${y - 14}q12 16 0 22q-12-6 0-22z`, '#a9ecf5')).join(''),
    maison: () => P('M0 0h480v400H0z', '#19b5a5') + P('M0 318h480v82H0z', '#ffd84a') + [20, 100, 180, 260, 340, 420].map((x, i) => O(x, 40 + i % 2 * 70, 7, '#4fd6c8')).join('') + g('porte', F('M34 322V120h100v202z', '#e02f4b') + O(50, 226, 6, '#ffcf33')) + hanging(340) + table(248, 226, 196) + fromage(316, 160, .7) + cat(166, 366, .95, 'sad'),
    fin: () => P('M0 0h480v400H0z', '#ff7fae') + pane(300, 36, 140, 130, [398, 74, 22]) + g('table', F('M-8 318h496v24H-8z', '#ffb765') + P('M0 342h480v58H0z', '#e8993f')) + cat(160, 322, 1.5, 'happy') + fromage(290, 212, 1.12) + P('M256 206c-10-14-28 0 0 18c28-18 10-32 0-18z', '#e02f4b'),
  };

  const mount = el => {
    let n = Math.min(state.page, story.pages.length), reading = false, timer = 0;
    el.append(h('<div class="reader"></div>')); const box = $(el, '.reader');
    const stop = () => { reading = false; clearTimeout(timer); telling++; hush(); const b = $(box, '.listen'); if (b) b.textContent = 'Read to me'; $$(box, '.on').forEach(x => x.classList.remove('on')); };
    const go = k => { const on = reading; stop(); n = k; state.page = k > story.pages.length ? 0 : k; save(); draw(); if (on) read(); };
    const light = id => { $$(box, '.pic').forEach(p => p.classList.toggle('on', !!id && p.dataset.w === id)); };
    const listen = () => { if (reading) return stop(); if (!voice()) return soundPanel(); read(); };
    // Reads the page with the words lighting up, then turns it
    const read = () => {
      const p = story.pages[n - 1], lines = p ? p.lines.map(l => l.words.map(w => say(w[0]))) : [[say(story.title)]], rows = $$(box, '.text [lang=fr]'); reading = true; $(box, '.listen').textContent = 'Stop reading';
      const mark = (i, k) => { $$(box, '.w.on').forEach(x => x.classList.remove('on')); const w = rows[i] && $$(rows[i], '.w')[k]; if (!w) return; w.classList.add('on'); light(w.dataset.p); };
      tell(lines.map(l => l.join(' ')), { part: i => mark(i, 0), word: (i, c) => { let k = 0, sum = 0; while (k < lines[i].length - 1 && c >= sum + lines[i][k].length + 1) { sum += lines[i][k].length + 1; k++; } mark(i, k); },
        end: () => { if (n < story.pages.length) timer = setTimeout(() => go(n + 1), 1100); else { stop(); timer = setTimeout(() => go(n + 1), 1400); } } });
    };
    const draw = () => {
      const p = story.pages[n - 1], last = n > story.pages.length, art = last ? 'fin' : p ? p.scene : 'cover';
      const words = p ? p.lines.map((l, i) => `<div><p lang="fr">${l.words.map((w, k) => `<button class="w" data-l="${i}" data-k="${k}"${w[3] ? ` data-p="${w[3]}"` : ''}>${esc(say(w[0]).replace(/ ([!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'))}</button>`).join(' ')}</p>${tr(l.en, 'p')}</div>`).join('') + '<p class="means" role="status">Tap any word, or anything in the picture.</p>' : '';
      const face = last ? `<h1 lang="fr">Fin</h1><p>${esc(say(story.end))}</p><div class="row"><button class="go" data-a="${state.quiet ? 'show' : 'hide'}">${state.quiet ? 'Read it with the English' : 'Read it again, French only'}</button><button data-a="print">Print it as a little book</button><button data-a="street">Back to the street</button></div><p class="say" role="status"></p>`
        : p ? words : `<h1 lang="fr">${esc(say(story.title))}</h1><p class="h1en">${story.titleEn}</p><p>Seven little pages, with the English under every line.</p><p class="notice">${esc(LESSON.notice)}</p>`;
      box.replaceChildren(h(`<div class="spread"><div class="plateau"><svg viewBox="0 0 480 400">${scene[art]()}</svg><div class="tag" hidden></div></div><div class="text">${face}</div></div>`), h(`<div class="turn"><button data-a="back"${n ? '' : ' disabled'}>← Back</button>${last ? '' : '<button class="listen">Read to me</button>'}<p class="count">${p ? `Page ${n} of ${story.pages.length}` : ''}</p>${last ? '' : `<button class="go" data-a="next">${n ? 'Turn the page →' : 'Open the book →'}</button>`}</div>`));
      const tag = $(box, '.tag'), names = p?.tags || {}, label = id => { const t = names[id]; tag.hidden = !t; if (t) tag.innerHTML = `<b lang="fr">${esc(say(t[0]))}</b>${tr(t[1])}`; };
      $$(box, '.pic').forEach(x => { const t = names[x.dataset.w]; if (!t) { x.classList.remove('pic'); return; } x.setAttribute('role', 'button'); x.setAttribute('tabindex', '0'); x.setAttribute('aria-label', say(t[0])); const tap = () => { stop(); label(x.dataset.w); light(x.dataset.w); PART.pop(tag); speak(say(t[0])); }; x.onclick = tap; x.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } }; });
      $$(box, '.w').forEach(b => { b.onclick = () => { stop(); const w = p.lines[b.dataset.l].words[b.dataset.k], fr = say(w[0]).replace(/[«».,!?]/g, '').trim(); b.classList.add('on'); light(w[3]); tag.hidden = true; $(box, '.means').innerHTML = `<b lang="fr">${esc(fr)}</b> ${esc(say(w[1]))}`; speak(fr); }; });
      if ($(box, '.listen')) $(box, '.listen').onclick = listen;
      $$(box, '[data-a]').forEach(b => { b.onclick = async () => {
        const a = b.dataset.a; if (a === 'back') return go(n - 1); if (a === 'next') { go(n + 1); scrollTo(0, 0); return; } if (a === 'street') { location.hash = ''; return; }
        if (a === 'hide' || a === 'show') { if (state.quiet !== (a === 'hide')) $(document, '#english').click(); return go(1); }
        const note = $(box, '.say'); b.disabled = true; note.textContent = 'Drawing your book…'; try { note.textContent = await PRINT.save('zine') ? 'Ready to print, fold and cut.' : 'Not saved this time.'; } catch (e) { console.error(e); note.textContent = 'That did not work. Please try once more.'; } b.disabled = false;
      }; });
      if (!still()) $(box, '.spread').animate([{ transform: 'perspective(1600px) rotateY(-14deg)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'ease-out' });
    };
    draw();
  };
  return { mount, scene, story, text };
})();
