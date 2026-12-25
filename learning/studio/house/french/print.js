// Printable sheets, drawn as SVG at 96 units per inch so that the preview and the PDF are the same drawing.
const PRINT = (() => {
  const size = () => state.paper === 'letter' ? [816, 1056] : [794, 1123];
  const { F, L, R, O, P } = ART;
  const T = (x, y, s, z, o = {}) => `<text x="${x}" y="${y}" font-size="${z}" font-family="${o.f || 'Patrick Hand'}" font-weight="${o.w || 400}" fill="${o.c || INK}" text-anchor="${o.a || 'start'}"${o.t ? ` transform="${o.t}"` : ''}>${esc(s)}</text>`;
  const ruler = document.createElement('canvas').getContext('2d');
  const wide = (s, z, f, w = 400) => { ruler.font = `${w} ${z}px "${f}"`; return ruler.measureText(s).width; };
  const wrap = (s, z, max, f = 'Patrick Hand', w = 400) => { const out = []; let l = ''; for (const x of s.split(' ')) { const t = l ? `${l} ${x}` : x; if (l && wide(t, z, f, w) > max) { out.push(l); l = x; } else l = t; } return l ? [...out, l] : out; };
  const fit = (s, z, max, f, w) => Math.min(z, z * max / Math.max(1, wide(s, z, f, w)));
  const G = { f: 'Grandstander', w: 800 }, C = { f: 'Playwrite FR Moderne' };
  const at = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;

  const poster = (W, H) => {
    const lines = LESSON.stops.find(s => s.id === 'affiche').lines.map(l => cap(say(l))), found = state.found, head = say(found ? '{TROUVÉ|TROUVÉE} !' : '{PERDU|PERDUE}'), n = 8, tw = W / n;
    const nz = fit(state.cat.nom, 62, W - 150, 'Grandstander', 800);
    return [P(`M0 0h${W}v${H}H0z`, found ? '#4fd694' : '#ff6b4a') + F(`M44 44H${W - 44}V${H - 150}H44z`, '#ffe066') + T(W / 2, 176, head, fit(head, 128, W - 150, 'Lilita One'), { f: 'Lilita One', a: 'middle', c: '#e02f4b' })
      + O(W / 2, 452, 218, '#3cc6ea') + at(W / 2, 640, 2.05, CAT.sit({ ...state.cat, mood: found ? 'happy' : 'calm' })) + T(W / 2, 740, state.cat.nom, nz, { ...G, a: 'middle' })
      + lines.map((l, i) => T(W / 2, 786 + i * 38, l, 30, { a: 'middle' })).join('')
      + P(`M0 ${H - 120}h${W}v120H0z`, '#fff') + Array.from({ length: n }, (_, i) => L(`M${i * tw} ${H - 120}v120`, INK, 2) + T(0, 0, say("Je l'ai {vu|vue} !"), 21, { a: 'middle', t: `translate(${(i + .5) * tw + 7} ${H - 60}) rotate(-90)` })).join('') + L(`M0 ${H - 120}h${W}`, INK, 2)];
  };

  // Handwritten notes on Seyès paper, the ruling used in French school notebooks: 8 mm lines, each split in four
  const notes = (W, H) => {
    const u = 30.24, m = 118, red = '#e02f4b', blue = '#2747c7', y = n => n * u - 1; let bg = P(`M0 0h${W}v${H}H0z`, '#fff');
    for (let i = 1; i * u / 4 < H; i++) bg += `<path d="M0 ${i * u / 4}h${W}" stroke="${i % 4 ? '#bfd3f5' : '#8f7fd6'}" stroke-width="${i % 4 ? .7 : 1.3}"/>`;
    for (let x = m + u; x < W; x += u) bg += `<path d="M${x} 0v${H}" stroke="#a99be0" stroke-width=".9"/>`;
    bg += `<path d="M${m} 0v${H}" stroke="${red}" stroke-width="1.8"/>`;
    const title = (n, s, z = 25) => T(m + 14, y(n), s, z, { ...C, c: blue }) + L(`M${m + 14} ${y(n) + 9}h${wide(s, z, 'Playwrite FR Moderne')}`, red, 2.4), pen = (x, n, s, c = INK, z = 25) => T(x, y(n), s, z, { c });
    const mini = { ...state.cat, size: 'petit', mood: 'calm' }, box = (x, yy, w = 40) => R(x, yy, w, 30, '#ffcf33', 2), k = (x, yy, z = .24) => at(x, yy, z, CAT.sit(mini));
    const pics = [['sur', k(0, 26, .22) + box(-22, 26)], ['sous', L('M-32 18h64M-26 18v40M26 18v40', '#a55a2a', 5) + k(0, 58, .23)], ['dans', k(0, 48, .24) + box(-24, 32, 48)], ['devant', box(-32, 18, 64) + k(0, 58, .25)], ['derrière', k(0, 44, .27) + box(-32, 28, 64)], ['entre', box(-56, 28, 30) + k(0, 58, .25) + box(26, 28, 30)], ['à côté de', box(-42, 28) + k(26, 58, .25)]];
    const cw = (W - m - 30) / 4;
    let s = bg + title(3, 'Où est le chat ?', 30) + pics.map(([w, d], i) => { const x = m + 20 + cw * (i % 4) + cw / 2, n = i < 4 ? 6.4 : 9.6; return at(x, y(n) - 62, 1, d) + T(x, y(n) + 20, w, 23, { a: 'middle', c: blue }); }).join('');
    s += T(m + 20 + cw * 3 + 6, y(8.4), 'à côté de + le', 19, { c: red }) + T(m + 20 + cw * 3 + 6, y(9.2), '= à côté du', 19, { c: red });
    s += title(12, 'Le sandwich') + at(m + 150, y(13.7), .92, ART.bread(0, 0, 'ne')) + R(m + 88, y(14) + 6, 124, 28, '#ff5a5a', 9) + T(m + 150, y(14) + 28, 'dort', 23, { a: 'middle', c: '#fff' }) + at(m + 150, y(15) + 26, .92, ART.bread(0, 0, 'pas'));
    s += [['Il ne dort pas.', INK], ["Il n'est pas là.   (n' + vowel)", INK], ["Il n'a pas de voiture.   (une → de)", INK], ["Il n'est pas parti.   (1st verb only)", INK]].map(([t, c], i) => pen(m + 262, 13 + i, t.replace(/^Il/, say('{Il|Elle}')).replace('parti', say('{parti|partie}')), c, 24)).join('');
    s += title(18, "La maison d'être") + at(m + 26, y(18.6), 1, F('M20 74L130 8L240 74V200H20z', '#ffe3bd') + F('M0 82L130 2L260 82', 'none') + L('M20 138h220') + F('M22 200v-50h26v50z', '#22b07d') + F('M212 200v-50h26v50z', '#22b07d') + L('M150 196l34-54') + at(80, 136, .3, CAT.sit({ ...mini, mood: 'happy' })) + L('M-10 176h28M8 168l10 8-10 8M244 176h28M262 168l10 8-10 8M190 190l22-38M202 152h10v11M138 132v-34M130 108l8-11 8 11', red, 4));
    s += [['{arrivé|arrivée}, {entré|entrée}', 19], ['{monté|montée}, {descendu|descendue}', 20], ['{sorti|sortie}, {parti|partie}', 21], ['{tombé|tombée}, {resté|restée}, {revenu|revenue}', 22]].map(([t, n]) => pen(m + 316, n, `${say('{Il|Elle}')} est ${say(t)}`, INK, 23)).join('') + pen(m + 316, 23, state.cat.g === 'm' ? 'une chatte → montée, sortie (+ e)' : 'un chat → monté, sorti (no e)', red, 23) + pen(m + 316, 24, `But: ${say('{il|elle}')} a mangé, ${say('{il|elle}')} a dormi`, blue, 23);
    s += title(27, 'La fin du mot') + [['le fromage, le bagage', 'age'], ['le gâteau, le chapeau', 'eau']].map(([t], i) => pen(m + 20, 28 + i, t, blue)).join('') + [['la baguette, la courgette'], ['la farine, la piscine']].map(([t], i) => pen(m + 320, 28 + i, t, red)).join('') + pen(m + 20, 30, 'Rebels: la page, la peau, l\'eau', INK, 24);
    s += title(32, 'Le e réveille les lettres') + pen(m + 20, 33, 'petit → petite,  gris → grise,  grand → grande', INK, 24);
    s += at(58, y(4), .5, CAT.sit({ ...mini, mood: 'happy' })) + at(20, y(12), .78, ART.thing.saumon) + at(22, y(27), .74, ART.thing.fromage);
    return [s];
  };

  // The café card. Row height grows a little on the taller A4 page.
  const menu = (W, H) => {
    const S = LESSON.cheatsheet, col = ['#e02f4b', '#2747c7', '#0f8a5a', '#7b3fd6']; let y = 236;
    let s = P(`M0 0h${W}v${H}H0z`, '#e8304f') + Array.from({ length: Math.ceil(W / 48) }, (_, i) => P(`M${i * 48} 0h24v${H}h-24z`, '#fff')).join('') + F(`M52 52H${W - 52}V${H - 52}H52z`, '#fff') + `<path d="M66 66H${W - 66}V${H - 66}H66z" fill="none" stroke="#e8304f" stroke-width="3"/>`;
    s += at(W - 252, 72, .9, ART.person('serveur', 'warm')) + P(`M${W - 252} 250h184v10h-184z`, '#fff') + T(104, 176, S.title, 92, { f: 'Lilita One', c: '#e02f4b' }) + T(106, 218, 'Everything you need, bonjour included', 25, { c: INK });
    const z = 30, gap = (H - 1056) / 12;
    S.sections.forEach(([t, rows], i) => { y += 6; s += T(104, y + 20, t, 29, { f: 'Lilita One', c: col[i] }) + L(`M104 ${y + 32}H${W - 104}`, col[i], 3); y += 60 + gap; rows.forEach(row => { const [fr, en] = row.phrase ? [COURSE.phrases[row.phrase].fr, COURSE.phrases[row.phrase].en] : row; const a = cap(say(fr)); s += T(104, y, a, fit(a, z, W - 208, 'Grandstander', 700), { f: 'Grandstander', w: 700 }); const long = wide(a, z, 'Grandstander', 700) + wide(say(en), 21, 'Patrick Hand') > W - 222; if (long) y += 25; s += T(long ? 104 : W - 104, y, say(en), 21, { a: long ? 'start' : 'end', c: '#4b4470' }); y += 35 + gap; }); });
    s += T(W / 2, H - 92, 'vous for strangers, tu for friends, children and cats', 24, { a: 'middle', c: '#e02f4b' });
    return [s];
  };

  const cards = (W, H) => {
    const cw = 336, ch = 230, x0 = (W - 2 * cw) / 2, y0 = (H - 4 * ch) / 2, tint = ['#3cc6ea', '#ff7fae', '#ffcf33', '#4fd694', '#ff8b3d', '#a679ff'], pages = [];
    for (let p = 0; p * 4 < LESSON.cards.length; p++) {
      let s = P(`M0 0h${W}v${H}H0z`, '#fff');
      LESSON.cards.slice(p * 4, p * 4 + 4).forEach((c, i) => {
        const x = x0, y = y0 + i * ch, bx = x + cw, t = tint[(p * 4 + i) % 6], own = (state.hooks[c.id] || '').trim();
        s += P(`M${x} ${y}h${cw}v${ch}h${-cw}z`, t) + `<svg x="${x + 48}" y="${y + 14}" width="240" height="164" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">${ART.hookRaw(c.id).replace(/<text[^]*?<\/text>/g, '')}</svg><rect x="${x + 48}" y="${y + 14}" width="240" height="164" fill="none" stroke="${INK}" stroke-width="3"/>`;
        s += T(x + cw / 2, y + 211, c.en, fit(c.en, 27, cw - 30, 'Grandstander', 800), { ...G, a: 'middle' });
        for (let k = 0; k < 6; k++) s += `<path d="M${bx} ${y + 88 + k * 25}h${cw}" stroke="#bcd8f5" stroke-width="1.2"/>`;
        s += `<path d="M${bx} ${y + 62}h${cw}" stroke="#ff5a6f" stroke-width="2"/>` + T(bx + 20, y + 49, c.fr, fit(c.fr, 32, cw - 40, 'Playwrite FR Moderne'), { ...C, c: '#2747c7' });
        s += T(bx + 20, y + 83, c.eg, 22) + wrap(own || c.hook, 21, cw - 44).slice(0, 4).map((l, k) => T(bx + 20, y + 133 + k * 25, l, 21, { c: '#e02f4b' })).join('');
        s += `<path d="M${bx} ${y}v${ch}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 6"/><path d="M${x} ${y}h${cw * 2}v${ch}h${-cw * 2}z" fill="none" stroke="${INK}" stroke-width="1"/>`;
      });
      s += T(W / 2, y0 - 14, 'Cut along the solid lines, fold on the dots, and glue the backs together.', 17, { a: 'middle', c: '#6a6390' }); pages.push(s);
    }
    return pages;
  };

  // The curriculum's pocket cards, six to a page
  const pocket = (W, H) => {
    const cw = 366, ch = 316, x0 = (W - 2 * cw) / 2, y0 = (H - 3 * ch) / 2, tint = ['#3cc6ea', '#ff7fae', '#ffcf33', '#4fd694', '#ff8b3d', '#a679ff'], pages = [];
    for (let p = 0; p * 6 < COURSE.pockets.length; p++) pages.push(P(`M0 0h${W}v${H}H0z`, '#fff') + COURSE.pockets.slice(p * 6, p * 6 + 6).map((c, i) => {
      const x = x0 + i % 2 * cw, y = y0 + Math.floor(i / 2) * ch;
      // A phrase too long for one line breaks after its first sentence, and gets more room
      const rows = c.phrases.map(r => { const cut = r.fr.search(/[.?!] \S/) + 2; return { en: r.en, fr: cut > 1 && fit(r.fr, 17, cw - 32, 'Grandstander', 700) < 13 ? [r.fr.slice(0, cut), r.fr.slice(cut)] : [r.fr] }; });
      const step = (ch - 62) / rows.reduce((n, r) => n + (r.fr.length > 1 ? 1.45 : 1), 0); let yy = y + 66;
      return P(`M${x} ${y}h${cw}v46h${-cw}z`, tint[(p * 6 + i) % 6]) + T(x + 16, y + 32, c.title, fit(c.title, 23, cw - 32, 'Grandstander', 800), G)
        + rows.map(r => { const long = r.fr.length > 1, top = yy; yy += step * (long ? 1.45 : 1); return r.fr.map((l, n) => T(x + 16, top + n * 15, l, fit(l, long ? 15 : 17, cw - 32, 'Grandstander', 700), { f: 'Grandstander', w: 700, c: '#2747c7' })).join('') + T(x + 16, top + (long ? 30 : 16), r.en, fit(r.en, 15, cw - 32, 'Patrick Hand'), { c: '#4b4470' }); }).join('')
        + `<path d="M${x} ${y}h${cw}v${ch}h${-cw}z" fill="none" stroke="${INK}" stroke-width="1"/>`;
    }).join(''));
    return pages;
  };

  // A book from one sheet: eight pages laid out so that folding and one cut put them in order. The top row is upside down.
  const zine = (W, H) => {
    const pw = H / 4, ph = W / 2, story = BOOK.story, m = 17, inner = pw - 2 * m;
    const page = n => {
      const p = story.pages[n - 1], art = `<svg x="${m}" y="${m + 6}" width="${inner}" height="${inner * 5 / 6}" viewBox="0 0 480 400">${BOOK.scene[p ? p.scene : 'cover'](true)}</svg><rect x="${m}" y="${m + 6}" width="${inner}" height="${inner * 5 / 6}" fill="none" stroke="${INK}" stroke-width="2.5"/>`; let y = m + inner * 5 / 6 + 38;
      if (!p) return art + wrap(say(story.title), 29, inner, 'Grandstander', 800).map((l, i) => T(pw / 2, y + 8 + i * 33, l, 29, { ...G, a: 'middle' })).join('') + T(pw / 2, y + 82, story.titleEn, 17, { a: 'middle', c: '#4b4470' });
      return art + p.lines.map(l => { const fr = wrap(BOOK.text(l), 17.5, inner, 'Grandstander', 700).map((t, i) => T(m, y + i * 22, t, 17.5, { f: 'Grandstander', w: 700 })); y += fr.length * 22 - 3; const en = wrap(say(l.en), 14.5, inner).map((t, i) => T(m, y + i * 16, t, 14.5, { c: '#4b4470' })); y += en.length * 16 + 16; return fr.join('') + en.join(''); }).join('') + T(pw / 2, ph - 12, n, 13, { a: 'middle', c: '#6a6390' });
    };
    const put = (n, col, up) => `<g transform="translate(${col * pw} ${up ? ph : 0})${up ? '' : ` rotate(180 ${pw / 2} ${ph / 2})`}">${page(n)}</g>`, fold = d => `<path d="${d}" stroke="#a99be0" stroke-width="1.2" stroke-dasharray="3 6" fill="none"/>`;
    const sheet = [6, 5, 4, 3].map((n, i) => put(n, i)).join('') + [7, 0, 1, 2].map((n, i) => put(n, i, true)).join('') + fold(`M${pw} 0v${W}M${pw * 2} 0v${W}M${pw * 3} 0v${W}M0 ${ph}h${pw}M${pw * 3} ${ph}h${pw}`) + L(`M${pw} ${ph}h${pw * 2}`, '#e02f4b', 2.5);
    // Folding instructions, on a second page
    const box = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`, grid = F('M0 0h200v140H0z', '#fff') + fold('M50 0v140M100 0v140M150 0v140M0 70h200'), cut = L('M50 70h100', '#e02f4b', 5);
    const steps = [['Fold the sheet into eight, then open it flat again.', grid], ['Cut along the red line in the middle, and only there.', grid + cut], ['Fold it in half the long way, with the pictures outside.', F('M0 40h200v70H0z', '#fff') + fold('M50 40v70M100 40v70M150 40v70') + L('M50 40h100', '#e02f4b', 5)], ['Push the two ends together until the middle opens, then wrap the pages around into a book.', F('M20 30l60 18v80l-60-18zM180 30l-60 18v80l60-18z', '#fff') + F('M80 48l20-22 20 22-20 22z', '#ffcf33') + F('M80 48l20 22v80l-20-22zM120 48l-20 22v80l20-22z', '#ffe9a8')]];
    const how = P(`M0 0h${W}v${H}H0z`, '#fff') + T(W / 2, 110, 'How to fold your little book', 40, { ...G, a: 'middle' }) + steps.map(([t, art], i) => box(110, 190 + i * 200, art) + T(350, 226 + i * 200, i + 1, 40, { ...G, c: '#e02f4b' }) + wrap(t, 25, W - 470).map((l, k) => T(390, 224 + i * 200 + k * 31, l, 25)).join('')).join('');
    return [P(`M0 0h${W}v${H}H0z`, '#fff') + `<g transform="translate(${W} 0) rotate(90)">${sheet}</g>`, how];
  };

  const make = { poster, notes, menu, cards, pocket, zine };
  // A plain list in columns for any part of the course: { title, sub, file, groups: [{ title, rows: [[fr, en]] }] }
  const sheet = x => { const two = columns(x, 2); if (two.length < 2) return two; const three = columns(x, 3); return three.length < two.length ? three : two; };
  const columns = ({ title, sub, groups }, n) => {
    const [W, H] = size(), m = 56, gap = 30, cw = (W - 2 * m - gap * (n - 1)) / n, top = 168, foot = H - 62, tint = ['#2747c7', '#e02f4b', '#0f8a5a', '#7b3fd6', '#c2570c', '#0d7f8c'], pages = []; let s = '', col = 0, y = top;
    const begin = () => { s = P(`M0 0h${W}v${H}H0z`, '#fff') + P(`M0 0h${W}v118H0z`, '#ffcf33') + L(`M0 118h${W}`, INK, 4) + T(m, 76, title, fit(title, 50, W - 2 * m - 220, 'Grandstander', 800), G) + T(m, 104, sub, 22) + `<svg x="${W - 190}" y="12" width="140" height="104" viewBox="-64 -84 128 92">${CAT.head({ ...state.cat, mood: 'happy' })}</svg>` + T(W / 2, H - 26, 'A French teacher has not checked this page yet.', 16, { a: 'middle', c: '#6a6390' }); col = 0; y = top; };
    const room = k => { if (y + k <= foot) return; if (++col === n) { pages.push(s); begin(); } else y = top; }; begin();
    groups.forEach((g, i) => { const c = tint[i % 6]; if (g.title) { room(Math.min(foot - top, 40 + g.rows.length * 40)); s += T(m + col * (cw + gap), y, g.title, fit(g.title, 22, cw, 'Grandstander', 800), { ...G, c }) + L(`M${m + col * (cw + gap)} ${y + 8}h${cw}`, c, 3); y += 34; }
      g.rows.forEach(([fr, en]) => { const b = wrap(en, 17, cw).slice(0, 2), k = 22 + b.length * 18; room(k); const x = m + col * (cw + gap); s += T(x, y, fr, fit(fr, 19, cw, 'Grandstander', 700), { f: 'Grandstander', w: 700, c }) + b.map((l, k2) => T(x, y + 18 + k2 * 18, l, 17, { c: '#4b4470' })).join(''); y += k; }); y += 16; });
    pages.push(s); return pages;
  };

  const list = [
    { id: 'zine', name: 'A little book', about: 'The cat and the moon, on one sheet. Fold it, make one cut, and it becomes a real book. Page two shows how.' },
    { id: 'notes', name: 'Handwritten notes', about: 'The whole story on French school paper. One page.' },
    { id: 'menu', name: 'Café cheat sheet', about: 'Every polite sentence for ordering, or for finding a cat.' },
    { id: 'cards', name: 'Picture cards', about: 'Twelve cards to cut and fold. They use your own memory tricks. Three pages.' },
    { id: 'pocket', name: 'Pocket phrases', about: 'Ten little cards for traveling. Cut out the ones you need. Two pages.' },
    { id: 'poster', name: 'Your poster', about: 'Your cat, ready for the fridge.' },
  ];
  const framed = (drawn, css) => { const [W, H] = size(); return drawn.map(b => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${css}${b}</svg>`); };
  const svg = (id, css = '') => framed(make[id](...size()), css);

  const loadFonts = () => window.FONT_DATA ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'font-data.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const pixels = async text => {
    const [W, H] = size(), k = 2.2, img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`; await img.decode(); await new Promise(r => setTimeout(r, 120));
    const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    const raw = atob(c.toDataURL('image/jpeg', .93).split(',')[1]); return { w: c.width, h: c.height, data: Uint8Array.from(raw, x => x.charCodeAt(0)) };
  };
  // A PDF is a list of numbered objects and a table saying where each one starts
  const pdf = pics => {
    const [W, H] = size().map(n => +(n * .75).toFixed(2)), enc = new TextEncoder(), out = [], pos = []; let n = 0;
    const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; out.push(b); n += b.length; }, obj = (i, ...x) => { pos[i] = n; put(`${i} 0 obj\n`); x.forEach(put); put('\nendobj\n'); };
    put('%PDF-1.4\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pics.length}/Kids[${pics.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
    pics.forEach((p, i) => { const a = 3 + i * 3, d = `q ${W} 0 0 ${H} 0 0 cm /I Do Q`; obj(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I ${a + 2} 0 R>>>>/Contents ${a + 1} 0 R>>`); obj(a + 1, `<</Length ${d.length}>>stream\n${d}\nendstream`); obj(a + 2, `<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.data.length}>>stream\n`, p.data, '\nendstream'); });
    const x = n; put(`xref\n0 ${pos.length}\n0000000000 65535 f \n${pos.slice(1).map(p => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer<</Size ${pos.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(out, { type: 'application/pdf' });
  };
  const save = async (id, custom) => {
    await loadFonts(); const css = `<style>${Object.entries(window.FONT_DATA).map(([f, [d, w]]) => `@font-face{font-family:"${f}";font-weight:${w};src:url(data:font/woff2;base64,${d}) format("woff2")}`).join('')}</style>`;
    const pics = []; for (const t of custom ? framed(sheet(custom), css) : svg(id, css)) pics.push(await pixels(t));
    const data = pdf(pics), filename = `${custom ? custom.file : { notes: 'french-notes', menu: 'cafe-cheat-sheet', cards: 'french-index-cards', pocket: 'french-pocket-phrases', poster: 'cat-poster', zine: 'le-chat-et-la-lune' }[id]}-${state.paper}.pdf`;
    if (window.claude?.use) { const d = await window.claude.use('downloads'); try { await d.save({ filename, data }); return true; } catch { return false; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); return true;
  };
  return { list, svg, save, sheet, saveSheet: x => save('', x) };
})();
