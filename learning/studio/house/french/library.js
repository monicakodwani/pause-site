// The whole course, by topic: a shop with one floor for each kind of thing, one search box, and a page for every item.
// The material is in library-data.js, which build.mjs makes from the curriculum. It loads the first time someone comes in.
const LIB = (() => {
  const FLOORS = [
    { id: 'verbes', fr: 'Les verbes', en: 'Verbs', unit: 'verbs', about: 'Every verb in every tense, with a machine to try them.', chips: [['to be', 'verbes/etre'], ['to have', 'verbes/avoir'], ['to go', 'verbes/aller'], ['to want', 'verbes/vouloir'], ['all of them', 'verbes']] },
    { id: 'grammaire', fr: 'La grammaire', en: 'Grammar', unit: 'topics', about: 'Short explanations with examples, and two things to try in each.', chips: [['le and la', 'grammaire/nouns'], ['questions', 'grammaire/questions'], ['saying no', 'grammaire/negation'], ['the past', 'grammaire/past'], ['the future', 'grammaire/future']] },
    { id: 'mots', fr: 'Les mots', en: 'Words', unit: 'words', about: 'Word walls by theme. Cover one side to test yourself.', chips: [['numbers', 'mots/V-numbers-early'], ['food', 'mots/V-food-staples'], ['family', 'mots/V-family'], ['colors', 'mots/V-colours-sizes'], ['animals', 'mots/V-animals']] },
    { id: 'phrases', fr: 'Les phrases', en: 'Phrases', unit: 'situations', about: 'What to say when you need to say something.', chips: [['say hello', 'phrases/00'], ['order food', 'phrases/A1.07'], ['ask the way', 'phrases/A1.08'], ['get help', 'phrases/A1.12']] },
    { id: 'conversations', fr: 'Les conversations', en: 'Conversations', unit: 'conversations', about: 'Read them, hear them, then act them out as a comic.', chips: [['at a café', 'conversations/D-A1.07-01'], ['at the station', 'conversations/D-A1.08-02'], ['at a hotel', 'conversations/D-A1.10-01']] },
    { id: 'sons', fr: 'Les sons', en: 'Sounds', unit: 'lessons', about: 'How French is said: the alphabet, every sound, and words that are easy to mix up.', chips: [['the alphabet', 'sons/alphabet'], ['the French r', 'sons/P-r-fr'], ['silent letters', 'sons/P-silent-endings']] },
    { id: 'textes', fr: 'Les petits textes', en: 'Short texts', unit: 'texts', about: 'Messages, announcements and little stories, with questions.', chips: [['my morning', 'textes/LC-A1.04-01'], ['a recipe', 'textes/LC-A2.05-01'], ['a movie review', 'textes/LC-A2.10-03']] },
    { id: 'culture', fr: 'La culture', en: 'Culture', unit: 'postcards', about: 'Small things that are good to know before you go.', chips: [['tu or vous', 'culture/C-tu-vous'], ['café habits', 'culture/C-cafe-customs']] },
  ];
  const PATH = { id: 'pas-a-pas', fr: 'Pas à pas', en: 'Step by step' };
  const TIMES = [['imperfect', 'Back then', 'imparfait'], ['compound_past', 'Yesterday', 'passé composé'], ['present', 'Now', 'présent'], ['near_future', 'Soon', 'futur proche'], ['future', 'One day', 'futur simple'], ['imperative', 'Do it!', 'impératif']];
  const PEOPLE = [['je', 'I'], ['tu', 'you, a friend'], ['il, elle, on', 'he, she, we'], ['nous', 'we'], ['vous', 'you, polite or several'], ['ils, elles', 'they']];
  const HUES = ['#ffcf33', '#ff7fae', '#3cc6ea', '#4fd694', '#ff8b3d', '#b79bff'];
  let D, time = 'present', person = 0;

  // ---- English for any form of a verb, built from topics.json
  const ending = (s, f) => s.replace(/^\S+/, f), VOWEL = /[aeiou]y$/;
  const third = b => ending(b, w => ({ have: 'has', do: 'does', go: 'goes' }[w] || (/y$/.test(w) && !VOWEL.test(w) ? w.replace(/y$/, 'ies') : /(s|sh|ch|x|o)$/.test(w) ? `${w}es` : `${w}s`)));
  const past = e => e.past || ending(e.en, w => /e$/.test(w) ? `${w}d` : /y$/.test(w) && !VOWEL.test(w) ? w.replace(/y$/, 'ied') : `${w}ed`);
  const ing = e => e.ing || ending(e.en, w => w === 'be' || /ee$/.test(w) ? `${w}ing` : /e$/.test(w) ? w.replace(/e$/, 'ing') : `${w}ing`);
  const english = (v, p, t) => {
    const e = v.english, be = /^be\b/.test(e.en), rest = e.en.replace(/^be ?/, ''), who = v.thing ? 'it' : ['I', 'you', 'he / she', 'we', 'you', 'they'][p], one = p === 2, am = p === 0 ? 'am' : one ? 'is' : 'are', was = p === 0 || one ? 'was' : 'were', join = (...x) => x.filter(Boolean).join(' ');
    return { present: () => e.now ? `${who} ${e.now}` : be ? join(who, am, rest) : `${who} ${one ? third(e.en) : e.en}`, compound_past: () => be ? join(who, was, rest) : `${who} ${past(e)}`, imperfect: () => be ? `${join(who, was, rest)}, ${who} used to ${e.en}` : `${who} ${e.state ? past(e) : `${was} ${ing(e)}`}, ${who} used to ${e.en}`, future: () => `${who} will ${e.en}`, near_future: () => `${who} ${am} going to ${e.en}`, imperative: () => v.fr === 'vouloir' ? 'please (very polite)' : `${p === 3 ? "let's " : ''}${p === 3 ? e.en : cap(e.en)}!` }[t]();
  };
  // Marks the part of a one-word form that changes from person to person
  const marked = (v, t, form) => {
    if (!['present', 'imperfect', 'future'].includes(t) || v.fr.includes(' ')) return esc(form);
    const last = f => f.split(/[ ']/).pop(), all = v.tenses[t].map(r => last(r[1])); let n = 0; while (all.every(w => w[n] && w[n] === all[0][n])) n++;
    const cut = form.length - last(form).length + n; return n < 2 || cut >= form.length ? esc(form) : `${esc(form.slice(0, cut))}<b class="end">${esc(form.slice(cut))}</b>`;
  };
  const formOf = (v, t, p) => (v.tenses[t] || []).find(r => r[0] === p) || (v.tenses[t] || [])[0];

  // ---- small shared pieces
  const link = (to, html, cls = '') => `<a class="${cls}" href="#cours/${esc(to)}">${html}</a>`;
  const line = (fr, en, tag = 'p') => { const p = h(`<${tag} class="ln"><span><b lang="fr">${esc(fr)}</b>${tr(en)}</span></${tag}>`); p.prepend(PART.hear(fr)); return p; };
  const head = (fr, en, about) => h(`<header class="lh"><h1>${esc(en)} <span class="fr2" lang="fr">${esc(fr)}</span></h1>${about ? `<p>${esc(about)}</p>` : ''}</header>`);
  const title = (t, sub) => h(`<header class="lh"><h1>${esc(t)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</header>`);
  const step = code => D.modules.find(m => m.id === code), byStep = list => D.modules.map(m => [m, list.filter(x => x.module === m.id)]).filter(x => x[1].length);
  // Previous and next inside a group, so there is always somewhere to go
  const onward = (list, i, to, name) => { const a = list[i - 1], b = list[i + 1]; return h(`<nav class="onward" aria-label="Nearby">${a ? link(to(a), `← ${esc(name(a))}`) : '<span></span>'}${b ? link(to(b), `${esc(name(b))} →`) : ''}</nav>`); };
  const saver = (label, sheet) => { const b = h(`<span class="saver"><button>${label}</button><span class="say" role="status"></span></span>`), say = $(b, '.say'); $(b, 'button').onclick = async () => { say.textContent = 'Drawing your page…'; try { say.textContent = await PRINT.saveSheet(sheet()) ? 'Ready to open and print.' : 'Not saved this time.'; } catch (e) { console.error(e); say.textContent = 'That did not work. Please try once more.'; } }; return b; };
  const lost = () => title('That page is not here', 'Try the search box, or pick a floor above.');
  const quiz = (prompt, en, options, right, why) => { const f = h(`<div class="ask"><p class="q"><b>${esc(prompt)}</b>${en ? tr(en) : ''}</p></div>`); f.append(PART.choices(options.map((o, i) => [o, i === right, i === right ? `Yes. ${why}` : 'Not this one. Have another look.']))); return f; };

  // ---- pictures for the floors, 340 x 120
  const { F, L, R, O, P, T } = ART;
  const PICTURE = {
    verbes: () => R(20, 26, 150, 84, '#ffcf33', 12) + R(34, 40, 122, 32, '#1b1533', 6) + T(95, 63, 'je parle', 20, '#ffcf33', 'Lilita One') + [48, 78, 108, 138].map((x, i) => O(x, 91, 9, ['#e8304f', '#fff', '#3cc6ea', '#4fd694'][i])).join('') + L('M170 60h24V30', INK, 7) + O(194, 24, 10, '#4fd694') + F('M212 96h34v14h-34z', '#fff') + `<g transform="translate(284 116) scale(.5)">${CAT.sit({ ...state.cat, mood: 'happy' })}</g>`,
    grammaire: () => F('M12 92V54h30V30h30v62z', '#e8304f') + R(48, 38, 16, 16, '#bff0ff', 2) + F('M18 54V34h12v20z', '#1b1533') + [['je', '#ffcf33'], ['ne', '#ff7fae'], ['dors', '#4fd694'], ['pas', '#ff7fae']].map(([w, c], i) => L(`M${72 + i * 64} 86h10`, INK, 5) + R(80 + i * 64, 48, 56, 44, c, 6) + T(108 + i * 64, 78, w, 22, INK, 'Lilita One')).join('') + [26, 56, 94, 122, 158, 186, 222, 250, 286, 314].map(x => O(x, 98, 9, '#fff')).join(''),
    mots: () => ['fromage', 'chapeau', 'poireau', 'clementine', 'chaussette', 'gateau'].map((k, i) => `<g transform="translate(${10 + i * 54} 20) scale(.5)">${ART.thing[k]}</g>` + L(`M${35 + i * 54} 74v10`, INK, 2) + R(12 + i * 54, 82, 46, 20, i % 2 ? '#a8d0ff' : '#fff', 4)).join('') + L('M4 110h332', INK, 5),
    phrases: () => [['Bonjour !', '#ffcf33', 10, -4], ['Merci !', '#4fd694', 122, 3], ["S'il vous plaît", '#ff7fae', 214, -3]].map(([t, c, x, a], i) => `<g transform="rotate(${a} ${x + 50} 60)">${F(`M${x} 34h${i === 2 ? 118 : 100}v50h-${i === 2 ? 118 : 100}l0-16q10-9 0-18z`, c)}${T(x + (i === 2 ? 60 : 53), 66, t, i === 2 ? 17 : 20, INK, 'Lilita One')}</g>`).join(''),
    conversations: () => `<g transform="translate(16 8) scale(.56)">${ART.person('marchande', 'happy')}</g><g transform="translate(212 8) scale(.56)">${ART.person('facteur', 'warm')}</g>` + F('M118 22h54v26h-34l-14 12v-12h-6z', '#fff') + F('M168 62h54v26h-6v12l-14-12h-34z', '#ffcf33') + O(132, 35, 3, INK) + O(145, 35, 3, INK) + O(158, 35, 3, INK) + T(195, 82, '?', 20, INK, 'Lilita One'),
    sons: () => `<g transform="translate(20 -2) scale(.56)">${ART.parrot('liar')}</g>` + [['é', 150, 52, '#ffcf33'], ['on', 196, 84, '#ff7fae'], ['ch', 240, 46, '#fff'], ['u', 292, 76, '#4fd694']].map(([t, x, y, c]) => O(x, y, 22, c) + T(x, y + 7, t, 21, INK, 'Lilita One')).join(''),
    textes: () => F('M20 28h84v76H20z', '#fff') + L('M32 44h60M32 58h60M32 72h40', '#8f7fd6', 4) + F('M124 40h92v56h-92z', '#ffcf33') + L('M124 40l46 32l46-32', INK, 4) + [['#e8304f', 240, 80], ['#3cc6ea', 262, 68], ['#4fd694', 284, 86], ['#7b4fe0', 306, 74]].map(([c, x, k]) => R(x, 106 - k, 20, k, c, 3)).join(''),
    culture: () => R(14, 22, 92, 74, '#bff0ff', 4) + F('M60 30L72 88H64Q60 74 56 88H48z', '#7b4fe0') + L('M52 70h16', INK, 3) + R(124, 28, 92, 74, '#ffcf33', 4) + `<g transform="translate(134 28) scale(.72)">${ART.thing.baguette}</g>` + R(234, 20, 92, 74, '#ff7fae', 4) + `<g transform="translate(280 88) scale(.36)">${CAT.sit({ ...state.cat, mood: 'calm' })}</g>`,
  };
  const size = () => ({ verbes: D.verbs.length, grammaire: Object.keys(D.chapters).length, mots: D.words.length.toLocaleString('en-US'), phrases: D.phrases.length, conversations: Object.keys(D.dialogues).length, sons: D.soundLessons.length, textes: D.texts.length, culture: D.culture.length });

  // ---- pages. Each draws into el; id is the rest of the address.
  const PAGE = {
    home(el) {
      const n = size(), shop = h(`<div class="shop"><div class="roof" aria-hidden="true"><svg viewBox="0 0 900 130" preserveAspectRatio="xMidYMax meet">${F('M40 130L96 66H804L860 130z', '#5a62c9')}${F('M250 84h400v-58h-400z', '#fff')}${T(450, 68, 'LES GALERIES', 44, '#e02f4b', 'Lilita One')}${[140, 720].map(x => F(`M${x} 122V88q20-22 40 0v34z`, '#ffe066')).join('')}<g transform="translate(206 70) scale(.44)">${CAT.sit({ ...state.cat, mood: 'happy' })}</g></svg></div></div>`);
      el.append(h('<header class="lh"><h1>Find any topic</h1><p>The whole French course, one floor for each kind of thing. Everything has its English beside it.</p></header>'));
      FLOORS.forEach(f => { const x = h(`<section class="floor" data-f="${f.id}">${link(f.id, `<h2>${f.en}</h2><span lang="fr">${f.fr}</span>`, 'name')}<div class="mid"><p>${n[f.id]} ${f.unit}. ${f.about}</p><div class="chips">${f.chips.map(([t, to]) => link(to, t)).join('')}</div></div><svg viewBox="0 0 340 120" aria-hidden="true">${PICTURE[f.id]()}</svg></section>`); shop.append(x); });
      shop.append(h(`<section class="floor ground" data-f="pas-a-pas">${link('pas-a-pas', '<h2>Step by step</h2><span lang="fr">Pas à pas</span>', 'name')}<div class="mid"><p>Not sure where to begin? The same course in order, in ${D.modules.length} steps from hello to living in France.</p><div class="chips">${link('pas-a-pas/00', 'start here')}</div></div><svg viewBox="0 0 340 120" aria-hidden="true">${F('M120 120V40h100v80z', '#7a1040') + F('M126 120V46h42v74zM172 120V46h42v74z', '#bff0ff') + O(162, 86, 4, '#ffcf33') + O(178, 86, 4, '#ffcf33') + F('M104 40h132l-12-22H116z', '#ffcf33') + F('M60 120v-30q-18-22 0-46q18 24 0 46M280 120v-30q-18-22 0-46q18 24 0 46', '#25a35a')}</svg></section>`));
      el.append(shop, h(`<p class="notice">${esc(LESSON.notice)}</p>`));
    },

    verbes(el, id) {
      if (id) return PAGE.verb(el, id);
      el.append(head('Les verbes', 'Verbs', 'Pick a time and every verb moves there. Then open one to see it for everybody.'), h(`<div class="times" role="group" aria-label="Time">${TIMES.slice(0, 5).map(([t, en, fr]) => `<button data-t="${t}">${en}<small lang="fr">${fr}</small></button>`).join('')}</div>`));
      const draw = () => { $$(el, '.times button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === time)); $$(el, '.vb').forEach(a => { const v = D.verbs.find(v => v.id === a.dataset.v), f = formOf(v, time, 0) || formOf(v, 'present', 0); const all = TIMES.slice(0, 5).map(([t]) => [t, formOf(v, t, 0)]).filter(x => x[1]); $(a, '.now').innerHTML = `<b lang="fr">${PART.steady(esc(f[1]), widest(all.map(x => x[1][1])))}</b><small class="tr" lang="en">${PART.steady(esc(english(v, f[0], v.tenses[time] ? time : 'present')), widest(all.map(([t, x]) => english(v, x[0], t))))}</small>`; }); };
      D.verbGroups.forEach((g, i) => { const s = h(`<section class="fam" style="--c:${HUES[i % 6]}"><h2>${esc(g.title)}</h2><p>${esc(g.about)}</p><div class="vbs"></div></section>`); D.verbs.filter(v => v.group === g.id).forEach(v => $(s, '.vbs').append(h(link(`verbes/${v.id}`, `<strong lang="fr">${esc(v.fr)}</strong><em>to ${esc(v.english.en)}</em><span class="now"></span>`, 'vb').replace('<a ', `<a data-v="${v.id}" `)))); el.append(s); });
      $(el, '.times').onclick = e => { const t = e.target.closest('button')?.dataset.t; if (!t) return; time = t; draw(); }; draw();
      el.append(h(`<section class="fam" style="--c:#fff"><h2>How the tenses work</h2><div class="chips">${[['the present', 'present'], ['the past', 'past'], ['the future', 'future'], ['want, can, must', 'wanting']].map(([t, f]) => link(`grammaire/${f}`, t)).join('')}</div></section>`));
    },
    // One verb: a machine with a time line and six people. The cat stands on the chosen time.
    verb(el, id) {
      const v = D.verbs.find(v => v.id === id); if (!v) return el.append(lost());
      const has = t => v.tenses[t]; if (!has(time)) time = 'present';
      const m = h(`<div class="machine"><div class="line">${TIMES.map(([t, en, fr]) => `<button data-t="${t}"${has(t) ? '' : ' disabled'}><i></i>${en}<small lang="fr">${fr}</small></button>`).join('')}<svg class="rider" viewBox="-64 -84 128 92" aria-hidden="true">${CAT.head({ ...state.cat, mood: 'happy' })}</svg></div><div class="screen"><p class="big" lang="fr"></p><p class="gl" lang="en"></p></div><div class="who" role="group" aria-label="Who">${PEOPLE.map(([fr, en], i) => `<button data-p="${i}"><b lang="fr">${fr}</b><small>${en}</small></button>`).join('')}</div></div>`);
      const every = Object.entries(v.tenses).flatMap(([t, rows]) => rows.map(r => [r[1], english(v, r[0], t)])), longFr = widest(every.map(x => x[0])), longEn = widest(every.map(x => x[1]));
      const draw = loud => {
        const rows = v.tenses[time], row = rows.find(r => r[0] === person) || rows[0];
        $$(m, '[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === time)); $$(m, '[data-p]').forEach(b => { b.disabled = !rows.some(r => r[0] === +b.dataset.p); b.setAttribute('aria-pressed', +b.dataset.p === row[0]); });
        $(m, '.big').innerHTML = PART.steady(marked(v, time, row[1]) + (time === 'imperative' ? ' !' : ''), longFr); $(m, '.gl').innerHTML = PART.steady(esc(english(v, row[0], time)), longEn); $(m, '.rider').style.left = `${(TIMES.findIndex(t => t[0] === time) + .5) / TIMES.length * 100}%`; if (loud) { PART.pop($(m, '.big')); speak(row[1]); }
      };
      m.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) time = b.dataset.t; else if (b.dataset.p) person = +b.dataset.p; else return; draw(true); };
      $(m, '.screen').append(PART.hear(() => $(m, '.big').textContent)); draw();
      el.append(h(`<header class="lh"><h1><span lang="fr">${esc(v.fr)}</span> to ${esc(v.english.en)}</h1><p>${v.means === v.english.en ? '' : `It can also mean: ${esc(v.means)}. `}Choose who, choose when. The part that changes is in color.</p></header>`), m);
      const ex = h('<section class="card"><h2>In real sentences</h2></section>'); v.examples.forEach(x => ex.append(line(...x))); ex.append(h(`<p class="tipline">${esc(v.note)}</p>`));
      const go = h('<section class="card"><h2>Your turn</h2></section>'); v.drills.forEach(q => go.append(ENCORE.exercise({ ...q, hint: q.en })));
      const two = h('<div class="two cards2"></div>'); two.append(ex, go);
      const all = h(`<section class="card"><h2>All of it at once</h2><div class="tables">${TIMES.filter(t => has(t[0])).map(([t, en, fr], i) => `<table style="--c:${HUES[i]}"><caption>${en} <span lang="fr">${fr}</span></caption><tbody>${v.tenses[t].map(r => `<tr><th scope="row" lang="fr">${marked(v, t, r[1])}</th><td lang="en" class="tr">${esc(english(v, r[0], t))}</td></tr>`).join('')}</tbody></table>`).join('')}</div></section>`);
      $(all, 'h2').after(saver('Save this verb as a PDF', () => ({ title: v.fr, sub: `to ${v.english.en}`, file: `verb-${v.id}`, groups: TIMES.filter(t => has(t[0])).map(([t, en, fr]) => ({ title: `${en.replace('!', '')}: ${fr}`, rows: v.tenses[t].map(r => [r[1], english(v, r[0], t)]) })) })));
      const near = D.verbs.filter(x => x.group === v.group); el.append(two, all, onward(near, near.indexOf(v), x => `verbes/${x.id}`, x => x.fr));
    },

    grammaire(el, id) {
      if (D.chapters[id]) return PAGE.chapter(el, id);
      el.append(head('La grammaire', 'Grammar', 'Fifteen small collections. Every topic shows an example, so you can spot the one you mean.'), h(`<nav class="chips" aria-label="Collections">${D.families.map(f => link(`grammaire/${f.id}`, esc(f.title))).join('')}</nav>`));
      D.families.forEach((f, i) => el.append(h(`<section class="fam" id="at-${f.id}" style="--c:${HUES[i % 6]}"><h2>${esc(f.title)}</h2><p><b>${esc(f.like)}.</b> ${esc(f.about)}</p><div class="gcs">${f.chapters.map(k => { const c = D.chapters[k], x = c.examples[0]; return link(`grammaire/${k}`, `<strong>${esc(c.title)}</strong><b lang="fr">${esc(x.fr)}</b>${tr(x.en)}`, 'gc'); }).join('')}</div></section>`)));
      return id;
    },
    chapter(el, id) {
      const c = D.chapters[id], f = D.families.find(f => f.chapters.includes(id)), i = D.families.indexOf(f);
      el.append(h(`<p class="crumb">${link(`grammaire/${f.id}`, `← ${esc(f.title)}`)}</p>`), title(c.title, c.formal && `In grammar books: ${c.formal}`));
      const board = h(`<section class="slate" style="--c:${HUES[i % 6]}"></section>`); c.examples.forEach(x => board.append(line(x.fr, x.en)));
      const why = h(`<section class="card"><h2>What is going on</h2><p>${esc(c.explanation)}</p><p class="pattern">${esc(c.template)}</p></section>`);
      const mix = h(`<section class="card mix"><h2>Easy to mix up</h2><p class="bad"><span>Not</span> <s lang="fr">${esc(c.contrast.mistake)}</s></p><p class="good"><span>Say</span> <b lang="fr">${esc(c.contrast.preferred)}</b></p><p>${esc(c.contrast.why)}</p></section>`); $(mix, '.good').append(PART.hear(c.contrast.preferred));
      const go = h('<section class="card"><h2>Your turn</h2></section>'); c.exercises.forEach(q => go.append(ENCORE.exercise(q)));
      const two = h('<div class="two cards2"><div></div><div></div></div>'); two.children[0].append(why, mix); two.children[1].append(go); el.append(board, two, onward(f.chapters, f.chapters.indexOf(id), x => `grammaire/${x}`, x => D.chapters[x].title));
    },

    mots(el, id) {
      if (D.themes[id]) return PAGE.theme(el, id);
      el.append(head('Les mots', 'Words', `${D.words.length.toLocaleString('en-US')} words in ${Object.keys(D.themes).length} themes.`), h(`<nav class="chips" aria-label="Areas">${D.areas.map(a => link(`mots/${a.id}`, esc(a.title))).join('')}</nav>`));
      D.areas.forEach((a, i) => el.append(h(`<section class="fam" id="at-${a.id}" style="--c:${HUES[i % 6]}"><h2>${esc(a.title)}</h2><div class="gcs">${a.clusters.map(k => { const w = D.words.filter(w => w.in.includes(k)); return link(`mots/${k}`, `<strong>${esc(D.themes[k].title)}</strong><small>${w.length} words</small><span class="few">${w.slice(0, 3).map(x => `<span><b lang="fr">${esc(x.fr)}</b> <span class="tr">${esc(x.en)}</span></span>`).join('')}</span>`, 'gc'); }).join('')}</div></section>`)));
      return id;
    },
    theme(el, id) {
      const t = D.themes[id], words = D.words.filter(w => w.in.includes(id)), a = D.areas.find(a => a.clusters.includes(id));
      el.append(h(`<p class="crumb">${link(`mots/${a.id}`, `← ${esc(a.title)}`)}</p>`), title(t.title, `${words.length} words. Tap one to hear it.${words.some(w => w.art) ? ' Blue ones are le, pink ones are la.' : ''}`));
      const bar = h('<div class="row tools2" role="group" aria-label="Ways to look at them"><button data-c="">See both</button><button data-c="en">Cover the English</button><button data-c="fr">Cover the French</button><button data-c="play" class="go">Practice as cards</button></div>'), body = h('<div class="body"></div>'), wall = h('<div class="wall"></div>');
      words.forEach(w => { const pic = ART.thing[bare(w.fr.replace(/^(le|la|l') ?/, ''))], b = h(`<button class="wd${w.art ? ` ${w.art}` : ''}">${pic ? `<svg viewBox="0 0 100 100" aria-hidden="true">${pic}</svg>` : ''}<b lang="fr">${esc(w.fr)}</b><span lang="en">${esc(w.en)}</span>${w.also ? `<small lang="fr">${esc(w.also)}</small>` : ''}</button>`); b.onclick = () => { b.classList.toggle('open'); speak(w.fr); }; wall.append(b); });
      bar.append(saver('Save as a PDF list', () => ({ title: t.title, sub: `${words.length} French words`, file: `words-${id.slice(2)}`, groups: [{ rows: words.map(w => [w.fr, w.en]) }] })));
      const pick = c => { $$(bar, '[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); body.replaceChildren(); if (c === 'play') NOTEBOOK.play(body, words, HUES[D.areas.indexOf(a) % 6]); else { wall.dataset.cover = c; $$(wall, '.open').forEach(b => b.classList.remove('open')); body.append(wall); } };
      bar.onclick = e => { if (e.target.dataset.c != null) pick(e.target.dataset.c); }; pick(''); el.append(bar, body, onward(a.clusters, a.clusters.indexOf(id), x => `mots/${x}`, x => D.themes[x].title));
    },

    phrases(el, id) {
      const f = D.phrases.find(p => p.id === id), code = f ? f.module : id, m = step(code), list = D.phrases.filter(p => p.module === code);
      if (m && list.length) {
        el.append(h(`<p class="crumb">${link('phrases', '← All the phrases')}</p>`), title(m.title, 'Tap the speaker to hear one.')); const g = h('<div class="slips"></div>');
        list.forEach((p, i) => { const s = h(`<section class="slip" id="at-${p.id}" style="--c:${HUES[i % 6]}"><h2>${esc(p.title)}</h2><p class="tipline">${esc(p.note)}</p></section>`); p.lines.forEach(x => $(s, '.tipline').before(line(...x))); g.append(s); });
        const all = byStep(D.phrases).map(x => x[0]); el.append(g, onward(all, all.indexOf(m), x => `phrases/${x.id}`, x => x.title)); return f && id;
      }
      el.append(head('Les phrases', 'Phrases', 'Pick a moment. Inside are the sentences for it.')); const g = h('<div class="tickets"></div>');
      const calm = HUES.map(c => c === '#ff8b3d' ? '#fff' : c); byStep(D.phrases).forEach(([m, l], i) => g.append(h(link(`phrases/${m.id}`, `<strong>${esc(m.title)}</strong><span>${l.map(p => esc(p.title)).join(', ')}</span><b lang="fr">${esc(l[0].lines[0][0])}</b>${tr(l[0].lines[0][1])}`, 'ticket').replace('<a ', `<a style="--c:${calm[i % 6]}" `)))); el.append(g);
    },

    conversations(el, id) {
      const all = Object.entries(D.dialogues), i = all.findIndex(x => x[0] === id), cast = ['serveur', 'marchande', 'facteur', 'voisin', 'colette'], who = i => cast[i % 5];
      if (i >= 0) {
        const c = all[i][1], partner = who(i), talk = h('<div class="talkthrough"></div>');
        el.append(h(`<p class="crumb">${link('conversations', '← All the conversations')}</p>`), title(c.title, c.context));
        c.turns.forEach(t => { const mine = t.speaker === c.you, b = h(`<div class="turnline${mine ? ' mine' : ''}"><svg viewBox="0 0 200 200" aria-hidden="true">${ART.person(mine ? cast[(i + 2) % 5] : partner, 'warm')}</svg></div>`); b.append(PART.bubble(t.fr, t.en, mine ? 'me' : '')); talk.append(b); });
        const bar = h('<div class="row"><button class="hearall">Hear it all</button><button class="go">Now act it out</button></div>'); $(bar, '.hearall').onclick = () => { const b = $$(talk, '.bub'), light = n => b.forEach((x, k) => x.classList.toggle('lit', k === n)); if (!tell(c.turns.map(t => t.fr), { part: light, end: () => light(-1) })) soundPanel(); };
        $(bar, '.go').onclick = () => { hush(); const s = ENCORE.dialogue(c, partner); bar.replaceWith(s); s.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' }); }; el.append(talk, bar, onward(all, i, x => `conversations/${x[0]}`, x => x[1].title)); return;
      }
      el.append(head('Les conversations', 'Conversations', 'Read one first. Then take a part and act it out.')); const g = h('<div class="duos"></div>');
      all.forEach(([k, c], i) => g.append(h(link(`conversations/${k}`, `<svg viewBox="0 0 380 200" aria-hidden="true">${`<g>${ART.person(who(i), 'happy')}</g><g transform="translate(180 0)">${ART.person(cast[(i + 2) % 5], 'warm')}</g>`}</svg><strong>${esc(c.title)}</strong><span>${esc(c.context)}</span>`, 'duo').replace('<a ', `<a style="--c:${HUES[i % 6]}" `)))); el.append(g);
    },

    sons(el, id) {
      const l = D.soundLessons.find(x => x.id === id);
      if (l) {
        el.append(h(`<p class="crumb">${link('sons/lecons', '← All the sound lessons')}</p>`), title(l.title)); const ex = h('<section class="slate" style="--c:#ffcf33"></section>');
        l.examples.forEach(([fr, en, s, note]) => { const x = line(fr, en); $(x, 'span').append(h(`<small class="snd">${esc(s)}. ${esc(note)}</small>`)); ex.append(x); });
        const why = h(`<section class="card"><h2>What to listen for</h2><p>${esc(l.text)}</p><p class="tipline">${esc(l.tip)}</p></section>`), go = h('<section class="card"><h2>Check yourself</h2></section>'); l.checks.forEach(q => go.append(quiz(q.prompt, '', q.options, q.right, q.why)));
        const two = h('<div class="two cards2"></div>'); two.append(why, go); el.append(ex, two, onward(D.soundLessons, D.soundLessons.indexOf(l), x => `sons/${x.id}`, x => x.title)); return;
      }
      el.append(head('Les sons', 'Sounds', 'Press a key to hear it in a word. The voice comes from your own device, so it can differ a little from a person.'), h('<nav class="chips"><a href="#cours/sons/tous">Every sound</a><a href="#cours/sons/alphabet">The alphabet</a><a href="#cours/sons/paires">Easy to mix up</a><a href="#cours/sons/lecons">Lessons</a></nav>'));
      const keys = h('<section class="fam" id="at-tous" style="--c:#fff"><h2>Every sound</h2><p class="how" role="status">Each key shows a usual spelling, and a word that has the sound.</p><div class="keys"></div></section>'), kinds = { oral: ['Vowels', '#ffcf33'], nasal: ['Vowels through the nose', '#ff7fae'], glide: ['Quick glides', '#4fd694'], consonant: ['Consonants', '#bff0ff'] };
      for (const [k, [name, c]] of Object.entries(kinds)) { $(keys, '.keys').append(h(`<h3>${name}</h3>`)); const r = h('<div class="keyrow"></div>'); D.sounds.filter(s => s.kind === k).forEach(s => { const b = h(`<button style="--c:${c}"><strong lang="fr">${esc(s.spell.split(/,| before| \(| in some| and /)[0].replace(/^(unstressed|some) /, ''))}</strong><b lang="fr">${esc(s.word)}</b>${tr(s.en)}</button>`); b.onclick = () => { $(keys, '.how').innerHTML = `<b lang="fr">${esc(s.word)}</b> (${esc(s.en)}) has /${esc(s.ipa)}/. ${esc(s.how)} Spelled: ${esc(s.spell)}.`; aloud(s.word); }; r.append(b); }); $(keys, '.keys').append(r); }
      const abc = h('<section class="fam" id="at-alphabet" style="--c:#ffcf33"><h2>The alphabet</h2><p>For spelling your name on the phone.</p><div class="abc"></div></section>'); D.letters.forEach(([l, ipa]) => { const b = h(`<button><strong lang="fr">${l}</strong><small>${esc(ipa)}</small></button>`); b.onclick = () => aloud(l); $(abc, '.abc').append(b); });
      const mix = h('<section class="fam" id="at-paires" style="--c:#ff7fae"><h2>Easy to mix up</h2><p>Hear one, then the other. Can you tell them apart with your eyes closed?</p><div class="pairs"></div></section>'); D.pairs.forEach(p => { const x = h(`<div class="pair"><small>${esc(p.note)}</small></div>`); p.words.forEach(([fr, en]) => $(x, 'small').before(line(fr, en))); $(mix, '.pairs').append(x); });
      const list = h(`<section class="fam" id="at-lecons" style="--c:#4fd694"><h2>Lessons</h2><div class="gcs">${D.soundLessons.map(x => link(`sons/${x.id}`, `<strong>${esc(x.title)}</strong><b lang="fr">${esc(x.examples[0][0])}</b>${tr(x.examples[0][1])}`, 'gc')).join('')}</div></section>`); el.append(keys, abc, mix, list); return id;
    },

    textes(el, id) {
      const t = D.texts.find(x => x.id === id);
      if (t) {
        const many = new Set(t.lines.map(l => l[0])).size > 1, sheet = h(`<section class="letter"></section>`); el.append(h(`<p class="crumb">${link('textes', '← All the texts')}</p>`), title(t.title, t.context));
        t.lines.forEach(([who, fr, en]) => { const x = line(fr, en); if (many) $(x, 'span').prepend(h(`<small class="spk">${esc(who.length < 2 ? `Person ${who}` : who)}</small>`)); sheet.append(x); });
        const bar = h('<button class="hearall">Hear it all</button>'); bar.onclick = () => { const b = $$(sheet, '.ln'), light = n => b.forEach((x, k) => x.classList.toggle('lit', k === n)); if (!tell(t.lines.map(l => l[1]), { part: light, end: () => light(-1) })) soundPanel(); }; sheet.append(bar);
        const go = h('<section class="card"><h2>Did you get it?</h2></section>'); t.questions.forEach(q => { if (q.options) return go.append(quiz(q.fr, q.en, q.options, q.right, `${q.clue[0]} ${q.clue[1]}`)); const f = h(`<div class="ask"><p class="q"><b lang="fr">${esc(q.fr)}</b>${tr(q.en)}</p><button>Show the answer</button></div>`); $(f, 'button').onclick = e => e.target.replaceWith(h(`<p class="tipline"><b>${esc(q.answer)}</b><br><span lang="fr">${esc(q.clue[0])}</span>${tr(q.clue[1])}</p>`)); go.append(f); });
        const two = h('<div class="two cards2"></div>'); two.append(sheet, go); el.append(two, onward(D.texts, D.texts.indexOf(t), x => `textes/${x.id}`, x => x.title)); return;
      }
      el.append(head('Les petits textes', 'Short texts', 'Each one takes a minute or two. They get longer as you go down.')); byStep(D.texts).forEach(([m, l], i) => el.append(h(`<section class="fam" style="--c:${HUES[i % 6]}"><h2>${esc(m.title)}</h2><div class="gcs">${l.map(x => link(`textes/${x.id}`, `<small class="kind">${esc(cap(x.genre.replace(/_/g, ' ')))}</small><strong>${esc(x.title)}</strong><span>${esc(x.context)}</span>`, 'gc')).join('')}</div></section>`)));
    },

    culture(el, id) {
      el.append(head('La culture', 'Culture', 'Twenty-five postcards. They describe habits, not rules, and people differ.')); const g = h('<div class="posts"></div>');
      D.culture.forEach((c, i) => g.append(h(`<article class="post" id="at-${c.id}" style="--c:${HUES[i % 6]}"><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p><p class="eg">${esc(c.example)}</p><p class="tipline">${esc(c.prompt)}</p></article>`))); el.append(g); return id;
    },

    // The same course in teaching order
    'pas-a-pas'(el, id) {
      const m = step(id);
      if (!m) { el.append(head('Pas à pas', 'Step by step', 'The course in order. Every step gathers its own grammar, words, phrases and texts. Nothing is locked.'), h(`<ol class="path">${D.modules.map((m, i) => `<li>${link(`pas-a-pas/${m.id}`, `<i>${i + 1}</i><strong>${esc(m.title)}</strong><span>${esc(m.outcome)}</span>`)}</li>`).join('')}</ol>`)); return; }
      const i = D.modules.indexOf(m), here = x => x.module === m.id, set = (t, c, list) => list.length && el.append(h(`<section class="fam" style="--c:${c}"><h2>${t}</h2><div class="chips">${list.map(([a, to]) => link(to, esc(a))).join('')}</div></section>`));
      el.append(h(`<p class="crumb">${link('pas-a-pas', '← All the steps')}</p>`), title(`${i + 1}. ${m.title}`, m.outcome));
      set('Words', HUES[0], Object.entries(D.themes).filter(x => here(x[1])).map(([k, t]) => [t.title, `mots/${k}`])); set('Phrases', HUES[4], D.phrases.filter(here).map(p => [p.title, `phrases/${p.id}`])); set('Grammar', HUES[2], Object.entries(D.chapters).filter(x => here(x[1])).map(([k, c]) => [c.title, `grammaire/${k}`]));
      set('Verbs', HUES[1], D.verbs.filter(here).map(v => [`${v.fr}: to ${v.english.en}`, `verbes/${v.id}`])); set('Sounds', HUES[3], D.soundLessons.filter(here).map(l => [l.title, `sons/${l.id}`])); set('Conversations', HUES[5], Object.entries(D.dialogues).filter(x => here(x[1])).map(([k, c]) => [c.title, `conversations/${k}`]));
      set('Short texts', HUES[1], D.texts.filter(here).map(t => [t.title, `textes/${t.id}`])); set('Culture', HUES[3], D.culture.filter(here).map(c => [c.title, `culture/${c.id}`])); el.append(onward(D.modules, i, x => `pas-a-pas/${x.id}`, x => x.title));
    },

    chercher(el, q) {
      const found = search(q), n = found.reduce((s, x) => s + x[1].length, 0); el.append(title(n ? `${n} ${n === 1 ? 'place' : 'places'} for “${q}”` : `Nothing for “${q}”`, n ? '' : 'Try one simple word, in English or in French. Accents do not matter.'));
      found.forEach(([f, hits]) => { const s = h(`<section class="fam hits" data-f="${f.id}"><h2>${f.en}</h2><div class="gcs"></div></section>`), put = l => l.forEach(x => $(s, '.gcs').append(h(link(x.to, `<strong${x.fr ? ' lang="fr"' : ''}>${esc(x.name)}</strong><span>${esc(x.sub)}</span>`, 'gc')))); put(hits.slice(0, 9)); if (hits.length > 9) { const b = h(`<button>Show ${hits.length - 9} more</button>`); b.onclick = () => { put(hits.slice(9)); b.remove(); }; s.append(b); } el.append(s); });
      if (!n) el.append(h(`<div class="chips">${FLOORS.map(f => link(f.id, f.en)).join('')}</div>`));
    },
  };

  // ---- search: one list of everything, ranked by how closely the words match
  const norm = t => bare(t).replace(/colour/g, 'color').replace(/^(to|the|a|an|le|la|les|un|une) (?=.)/, '').replace(/^l'/, '');
  let index;
  const build = () => {
    const add = (floor, to, name, sub, keys, more = '', fr, boost = 0) => index.push({ floor, to, name, sub, fr, boost, keys: keys.filter(Boolean).map(norm), more: ` ${bare(more).replace(/colour/g, 'color')} ` }); index = [];
    D.verbs.forEach(v => add('verbes', `verbes/${v.id}`, v.fr, `to ${v.english.en}`, [v.fr, v.english.en, past(v.english), ...v.means.split(/, | \(/)], Object.values(v.tenses).flat().map(r => r[1]).join(' '), true, 6));
    add('verbes', 'verbes', 'All the verbs', 'In every tense', ['verbs', 'verbes', 'conjugation', 'tenses'], '', false, 9);
    D.families.forEach(f => { add('grammaire', `grammaire/${f.id}`, f.title, f.like, [f.title], f.find, false, 8); f.chapters.forEach(k => { const c = D.chapters[k]; add('grammaire', `grammaire/${k}`, c.title, `${c.examples[0].fr} ${c.examples[0].en}`, [c.title, c.formal, ...c.title.split(/, |: | and /)], `${f.title} ${f.find} ${c.template} ${c.examples.map(x => `${x.fr} ${x.en}`).join(' ')}`); }); }); add('grammaire', 'grammaire', 'All the grammar', `${Object.keys(D.chapters).length} topics`, ['grammar', 'grammaire'], '', false, 9);
    D.areas.forEach(a => { add('mots', `mots/${a.id}`, a.title, 'A collection of word walls', [a.title, ...a.title.split(/, | and /)], '', false, 5); a.clusters.forEach(k => add('mots', `mots/${k}`, D.themes[k].title, 'A word wall', [D.themes[k].title, ...D.themes[k].title.split(/, | and /)], '', false, 4)); }); D.words.forEach(w => add('mots', `mots/${w.in[0]}`, w.fr, w.en, [w.fr, ...w.en.split(/; | or /)], w.also, true)); add('mots', 'mots', 'All the words', 'By theme', ['words', 'vocabulary', 'mots'], '', false, 9);
    D.phrases.forEach(p => add('phrases', `phrases/${p.id}`, p.title, p.lines.map(x => x[0]).join(' '), [p.title], p.lines.flat().join(' '))); Object.entries(D.dialogues).forEach(([k, c]) => add('conversations', `conversations/${k}`, c.title, c.context, [c.title], `${c.context} ${c.turns.map(t => `${t.fr} ${t.en}`).join(' ')}`));
    D.soundLessons.forEach(l => add('sons', `sons/${l.id}`, l.title, `${l.examples[0][0]} ${l.examples[0][1]}`, [l.title], l.text)); add('sons', 'sons/alphabet', 'The alphabet', 'A to Z', ['alphabet', 'letters', 'abc', 'spelling'], '', false, 9); add('sons', 'sons', 'Every sound', 'With a word for each', ['sounds', 'pronunciation'], '', false, 9);
    D.texts.forEach(t => add('textes', `textes/${t.id}`, t.title, t.context, [t.title], `${t.context} ${t.lines.map(l => `${l[1]} ${l[2]}`).join(' ')}`)); D.culture.forEach(c => add('culture', `culture/${c.id}`, c.title, c.text.split(/\. /)[0], [c.title], `${c.text} ${c.example}`));
  };
  const search = raw => {
    if (!index) build(); const q = norm(raw); if (!q) return []; const words = q.split(' ');
    const score = x => { let s = 0; for (const k of x.keys) { const p = ` ${k} `; s = Math.max(s, k === q ? 100 : p.includes(` ${q} `) ? 70 - Math.min(20, k.length - q.length) : q.length > 1 && k.startsWith(q) ? 45 : q.length > 2 && p.includes(` ${q}`) ? 35 : 0); } if (s < 40 && q.length > 2) s = Math.max(s, x.more.includes(` ${q} `) ? 34 : words.length > 1 && words.every(w => ` ${x.keys.join(' ')}${x.more}`.includes(` ${w}`)) ? 26 : 0); return s && s + x.boost; };
    const hits = index.map(x => [score(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]), seen = new Set(), floors = new Map();
    for (const [s, x] of hits) { const id = `${x.to}|${x.name}`; if (seen.has(id)) continue; seen.add(id); if (!floors.has(x.floor)) floors.set(x.floor, [s, []]); floors.get(x.floor)[1].push(x); }
    return [...floors].sort((a, b) => b[1][0] - a[1][0]).map(([f, [, l]]) => [FLOORS.find(x => x.id === f), l]);
  };

  const load = () => D ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'library-data.js'; s.onload = () => { D = window.LIBRARY; ok(); }; s.onerror = no; document.head.append(s); });
  const parts = () => location.hash.slice(1).split('/').map(x => { try { return decodeURIComponent(x); } catch { return x; } });
  const floorOf = id => FLOORS.find(f => f.id === id) || (id === PATH.id ? PATH : null), scrolls = {}; let shown = '';
  // Draws the page the address points to. The search box stays, so typing is never interrupted.
  const page = back => {
    const [, floor = '', ...rest] = parts(), box = $(document, '.lib .hall'), id = rest.join('/'); if (!box) return;
    document.body.dataset.floor = floor || 'accueil'; $$(document, '.lift a').forEach(a => { if (a.dataset.f === floor) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); } else a.removeAttribute('aria-current'); });
    box.replaceChildren(); const to = Object.hasOwn(PAGE, floor) ? PAGE[floor](box, id) : (PAGE.home(box), ''), mark = to && document.getElementById(`at-${to}`); shown = location.hash;
    if (floor === 'chercher') return; if (back && scrolls[shown]) scrollTo(0, scrolls[shown]); else if (mark) mark.scrollIntoView({ block: 'start' }); else scrollTo(0, 0);
  };
  return {
    FLOORS, english, get at() { return shown; }, search: q => load().then(() => search(q)),
    name: () => { const f = floorOf(parts()[1]); return f ? [f.fr, f.en] : ['Les Galeries', 'Every topic']; },
    leave: () => { if (shown) scrolls[shown] = scrollY; },
    async mount(el) {
      const old = $(document, '.lib'); if (old && el.contains(old)) { const [, f, q = ''] = parts(); $(old, '#find').value = f === 'chercher' ? q : ''; return page(true); }
      el.replaceChildren(h('<div class="lib"><p class="hall">Opening the doors…</p></div>'));
      try { await load(); } catch { $(el, '.hall').textContent = 'The course did not load. Please check your connection and open this page again.'; return; }
      if (parts()[0] !== 'cours') return;
      const box = h(`<div class="lib"><div class="libtop"><form class="find" role="search"><label for="find">Search the whole course</label><input id="find" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="eat, past tense, kitchen…"></form><nav class="lift" aria-label="Floors">${[...FLOORS, PATH].map(f => `<a href="#cours/${f.id}" data-f="${f.id}">${f.en}</a>`).join('')}</nav></div><div class="hall"></div></div>`), find = $(box, '#find'), [, f, q] = parts();
      el.replaceChildren(box); if (f === 'chercher') find.value = q || '';
      find.oninput = () => { const v = find.value.trim(), to = v ? `#cours/chercher/${encodeURIComponent(v)}` : '#cours'; history[location.hash.includes('/chercher/') ? 'replaceState' : 'pushState'](null, '', to); page(); };
      $(box, '.find').onsubmit = e => { e.preventDefault(); find.blur(); }; page(true);
    },
  };
})();
