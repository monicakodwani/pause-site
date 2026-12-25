// Tag every item, open the stall, and let the sorting show the pattern.
ACTIVITIES.market = (el, s, api) => {
  const pic = id => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART.thing[id]}</svg>`;
  el.append(h(`<div><div class="awning" aria-hidden="true"></div><p class="intro">${s.intro}</p><div class="stall">${s.items.map(i => `<button class="item" data-id="${i.id}">${pic(i.id)}<span class="tag" lang="fr"><b class="art">?</b> <span>${i.word}</span></span><small>${i.en}</small></button>`).join('')}</div><div class="after"><button class="go" disabled>Open the stall</button><p class="say" role="status">Tap once for le, again for la.</p></div></div>`));
  const stall = $(el, '.stall'), go = $(el, '.go'), say1 = $(el, '.after .say'), items = $$(stall, '.item'), of = b => s.items.find(i => i.id === b.dataset.id);
  items.forEach(b => { b.onclick = () => { const a = $(b, '.art'); a.textContent = a.textContent === 'le' ? 'la' : 'le'; b.dataset.a = a.textContent; const left = items.filter(x => !x.dataset.a).length; go.disabled = !!left; say1.textContent = left ? `${left} to go.` : 'All tagged. Any last changes?'; }; });
  go.onclick = async () => {
    go.remove(); let wrong = 0;
    items.forEach(b => { b.onclick = () => speak(`${of(b).art} ${of(b).word}`); const i = of(b); if (b.dataset.a !== i.art) { wrong++; b.classList.add('fell'); $(b, '.art').textContent = i.art; } b.dataset.a = i.art; });
    say1.textContent = wrong ? `${wrong} ${wrong === 1 ? 'tag was' : 'tags were'} on the wrong thing, and the wind has fixed ${wrong === 1 ? 'it' : 'them'}. ${s.reveal}` : `Every tag is right. ${s.reveal}`;
    await wait(1500);
    const ends = [...new Set(s.items.map(i => i.end))].sort((a, b) => s.items.find(i => i.end === a).art < s.items.find(i => i.end === b).art ? 1 : -1);
    PART.glide(items, () => {
      stall.classList.add('sorted');
      ends.forEach(e => { const g = h(`<div class="crate" data-a="${s.items.find(i => i.end === e).art}"><h3>-${e}</h3><div></div></div>`); items.filter(b => of(b).end === e).forEach(b => { $(b, '.tag span').innerHTML = `${of(b).word.slice(0, -e.length)}<mark>${e}</mark>`; g.lastChild.append(b); }); stall.append(g); });
    });
    el.firstElementChild.append(bets(s.bets.items, s.bets.ask));
  };
  // Fresh words for as long as you like: nouns from the curriculum with these telling endings
  const deal = () => { const left = COURSE.nouns.filter(n => !dealt.has(n.word)), got = []; while (got.length < 4 && left.length) got.push(...left.splice(Math.floor(Math.random() * left.length), 1)); got.forEach(n => dealt.add(n.word)); if (COURSE.nouns.length - dealt.size < 4) dealt.clear(); return got; };
  const dealt = new Set([...s.items, ...s.bets.items].map(i => i.word));
  const more = () => { const b = h('<button class="go deal">Deal four more words</button>'); b.onclick = () => { const box = bets(deal(), 'Four more.'); b.replaceWith(box); box.scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' }); }; return b; };
  const bets = (items, ask) => {
    const box = h(`<section class="bets"><h2>${ask}</h2><div class="cards"></div></section>`); let n = 0;
    items.forEach(i => {
      const c = h(`<div class="flipcard"><div class="q">?</div><p class="big" lang="fr"><span class="art">…</span> ${i.word}</p><div class="row"><button>le</button><button>la</button></div><p class="say" role="status"></p></div>`);
      $$(c, 'button').forEach(b => { b.onclick = () => { const ok = b.textContent === i.art; $(c, '.art').textContent = i.art; if (i.id) $(c, '.q').outerHTML = pic(i.id); else { $(c, '.q').textContent = i.art; $(c, '.q').classList.add('art'); } $(c, '.big').innerHTML = `<b>${i.art}</b> ${i.word.slice(0, -i.end.length)}<mark>${i.end}</mark>`; $$(c, 'button').forEach(x => { x.disabled = true; x.classList.toggle('right', x.textContent === i.art); }); $(c, '.say').textContent = `${ok ? 'You called it.' : `It's ${i.art}, because of -${i.end}.`} It means ${i.en}.`; c.dataset.a = i.art; speak(`${i.art} ${i.word}`); PART.pop(c); if (++n === items.length) { if (el.dataset.done) { box.after(more()); return; } el.dataset.done = 1; box.after(h(`<section class="rebels"><h2>${s.rebels.ask}</h2><div class="cards">${s.rebels.items.map(([f, e]) => `<figure><b lang="fr">${esc(f)}</b><figcaption>${e}</figcaption></figure>`).join('')}</div></section>`)); $(el, '.rebels').append(more()); el.firstElementChild.append(PART.finish(api, s.end)); } }; });
      $(box, '.cards').append(c);
    });
    return box;
  };
};
