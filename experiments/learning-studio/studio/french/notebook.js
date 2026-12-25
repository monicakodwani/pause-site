// The notebook: picture cards to recall, and sheets to print.
const NOTEBOOK = {
  mount(el, api) {
    el.append(h(`<div class="book"><div class="tabs" role="group" aria-label="Notebook pages"><button data-t="cards">Remember</button><button data-t="print">Print</button></div><div class="leaf"></div></div>`));
    const leaf = $(el, '.leaf'), show = t => { $$(el, '.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); leaf.replaceChildren(); NOTEBOOK[t](leaf, api); };
    $(el, '.tabs').onclick = e => { if (e.target.dataset.t) show(e.target.dataset.t); }; show('cards');
  },
  // The story's picture cards, then one deck for each pocket card in the curriculum
  decks: [{ id: 'story', title: 'The cat story', cards: LESSON.cards }, ...COURSE.pockets.map(p => ({ id: p.id, title: p.title, cards: p.phrases }))],
  cards(page) {
    const deck = NOTEBOOK.decks.find(d => d.id === state.deck) || NOTEBOOK.decks[0], tint = ['#3cc6ea', '#ffcf33', '#4fd694', '#ff8b3d', '#a679ff', '#ff7fae'][NOTEBOOK.decks.indexOf(deck) % 6];
    page.innerHTML = `<label class="deckpick">Deck <select id="deck">${NOTEBOOK.decks.map(d => `<option value="${d.id}"${d === deck ? ' selected' : ''}>${esc(d.title)}</option>`).join('')}</select></label><div class="table"></div>`;
    $(page, 'select').onchange = e => { state.deck = e.target.value; save(); NOTEBOOK.cards(page); };
    NOTEBOOK.play($(page, '.table'), deck.cards, tint);
  },
  // Plays any list of { id, fr, en } as cards to recall
  play(leaf, cards, tint) {
    const face = c => c.hook ? ART.hook(c.id) : `<div class="face" style="background:${tint}">${esc(c.en)}</div>`;
    let queue = cards.filter(c => !state.known[c.id]);
    const next = () => {
      if (!queue.length) { leaf.innerHTML = '<div class="alldone"><h2>You know this whole deck.</h2><p>They will still be here next week, or next month.</p><button class="go">Go through them again</button></div>'; $(leaf, 'button').onclick = () => { cards.forEach(c => { delete state.known[c.id]; }); save(); queue = [...cards]; next(); }; return; }
      const c = queue[0], card = h(`<div class="rcard"><p class="count">${queue.length} ${queue.length === 1 ? 'card' : 'cards'} left</p>${face(c)}${c.hook ? `<h2>${esc(c.en)}</h2>` : ''}<form><label for="try">Say it, or write it</label><div class="row"><input id="try" lang="fr" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="go">Turn the card</button></div></form></div>`);
      $(card, 'form').onsubmit = e => { e.preventDefault(); turn(c, $(card, 'input').value); };
      leaf.replaceChildren(PART.pop(card));
    };
    const turn = (c, tried) => {
      const how = match(tried, c.fr), note = !tried.trim() ? '' : how === 'same' ? 'Exactly right.' : how ? 'Right. Just mind the accents.' : `You wrote « ${tried.trim()} ».`;
      const card = h(`<div class="rcard back">${face(c)}<div class="fr"><h2 lang="fr">${esc(c.fr)}</h2></div><p class="note" role="status">${esc(note)}</p>${c.hook ? `<p class="hookline">${esc(c.hook)}</p><p class="eg" lang="fr">${esc(c.eg)} <small lang="en">${esc(c.egEn)}</small></p>` : ''}<label for="own">${c.hook ? 'Your own memory trick, if you have a better one' : 'A memory trick of your own'}</label><textarea id="own" rows="2" maxlength="90">${esc(state.hooks[c.id] || '')}</textarea><div class="row"><button data-r="later">Not yet, show me again</button><button class="go" data-r="known">I know it</button></div></div>`);
      $(card, '.fr').append(PART.hear(c.fr)); $(card, 'textarea').oninput = e => { state.hooks[c.id] = e.target.value; save(); };
      card.onclick = e => { const r = e.target.dataset?.r; if (!r) return; queue.shift(); if (r === 'known') { state.known[c.id] = true; save(); } else queue.splice(Math.min(3, queue.length), 0, c); next(); };
      leaf.replaceChildren(card); if (!still()) card.animate([{ transform: 'perspective(900px) rotateY(80deg)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' }); speak(c.fr); $(card, '.go').focus({ preventScroll: true });
    };
    next();
  },
  print(leaf) {
    const draw = () => {
      leaf.innerHTML = `<div class="paper row" role="group" aria-label="Paper size"><button data-p="letter" aria-pressed="${state.paper === 'letter'}">US Letter</button><button data-p="a4" aria-pressed="${state.paper === 'a4'}">A4</button></div><div class="sheets">${PRINT.list.map(s => `<figure><div class="page">${PRINT.svg(s.id)[0]}</div><figcaption><h3>${s.name}</h3><p>${s.about}</p><button class="go" data-s="${s.id}">Save as PDF</button><p class="say" role="status"></p></figcaption></figure>`).join('')}</div>`;
      $(leaf, '.paper').onclick = e => { if (e.target.dataset.p) { state.paper = e.target.dataset.p; save(); draw(); } };
      $$(leaf, '[data-s]').forEach(b => { b.onclick = async () => { const say = b.nextElementSibling; b.disabled = true; say.textContent = 'Drawing your page…'; try { say.textContent = await PRINT.save(b.dataset.s) ? 'Ready to open and print.' : 'Not saved this time.'; } catch (e) { console.error(e); say.textContent = 'That did not work. Please try once more.'; } b.disabled = false; }; });
    };
    draw();
  },
};
