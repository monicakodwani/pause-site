// Reusable pieces that any activity, in any subject, can use.
const PART = {
  // A button that reads French aloud, or explains how to add a French voice
  hear(text) { const b = h('<button class="hear" aria-label="Hear it"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>'); b.onclick = () => aloud(typeof text === 'function' ? text() : text); return b; },
  // A speech bubble with its English underneath. A tap reads the French aloud, and shows the English if it was hidden.
  bubble(fr, en, cls = '') { const b = h(`<button class="bub ${cls}"><span lang="fr">${rich(fr)}</span>${tr(en)}</button>`); b.onclick = () => { b.classList.toggle('peek'); speak(say(fr)); }; return b; },
  // Text that changes, in a space already big enough for the longest thing it will say, so nothing around it moves
  steady(html, long) { return `<span class="steady" data-long="${esc(long)}"><span>${html}</span></span>`; },
  // A few key words to meet before a scene
  starters(list) { const p = h('<div class="starters" role="group" aria-label="Words you will meet"></div>'); list.forEach(([fr, en]) => { const b = h(`<button><b lang="fr">${esc(fr)}</b><small lang="en">${esc(en)}</small></button>`); b.onclick = () => aloud(fr); p.append(b); }); return p; },
  // chat | chatte. Everything that listens for "cat" redraws.
  flip() {
    const b = h('<div class="flip" role="group" aria-label="un chat or une chatte"><button data-g="m">un chat</button><button data-g="f">une chatte</button></div>');
    const draw = () => $$(b, 'button').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === state.cat.g));
    b.onclick = e => { const g = e.target.dataset.g; if (!g) return; state.cat.g = g; save(); draw(); b.dispatchEvent(new Event('cat', { bubbles: true })); };
    draw(); return b;
  },
  // Hints that open one at a time, only when asked
  hints(list) {
    const box = h('<div class="hints"><ol aria-live="polite"></ol><button>Give me a hint</button></div>'); let k = 0;
    $(box, 'button').onclick = e => { $(box, 'ol').append(h(`<li>${esc(list[k++])}</li>`)); if (k === list.length) e.target.remove(); else e.target.textContent = 'One more hint'; };
    return box;
  },
  // Choices that explain themselves. Wrong answers stay available and say why.
  choices(list, onRight) {
    const box = h('<div><div class="row opts"></div><p class="say" role="status"></p></div>');
    list.forEach(([label, right, why]) => { const b = h('<button></button>'); b.textContent = label; b.onclick = () => { $(box, '.say').textContent = why; b.classList.add(right ? 'right' : 'no'); if (right) { $$(box, 'button').forEach(x => { x.disabled = true; }); onRight?.(); } }; $(box, '.opts').append(b); });
    return box;
  },
  // The line that closes a stop and points onward
  finish(api, text) { api.done(); const p = h(`<div class="finish" role="status"><svg viewBox="-64 -84 128 92" aria-hidden="true">${CAT.head({ ...state.cat, mood: 'happy' })}</svg><p></p></div>`); $(p, 'p').textContent = say(text); if (api.learned) p.append(api.learned()); p.append(api.nextButton()); if (api.dialogue) setTimeout(() => p.after(ENCORE.offer(api.dialogue))); return p; },
  // Slides things from where they were to where they are now
  glide(els, change) {
    const was = new Map(els.map(e => [e, e.getBoundingClientRect()])); change(); if (still()) return;
    els.forEach((e, i) => { const a = was.get(e), b = e.getBoundingClientRect(); e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)` }, { transform: 'none' }], { duration: 750, delay: i * 50, easing: 'cubic-bezier(.5,0,.2,1.25)', fill: 'backwards' }); });
  },
  pop(el) { if (!still()) el.animate([{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1 }, { transform: 'none' }], { duration: 360, easing: 'ease-out' }); return el; },
};
