// Material straight from the French curriculum: grammar chapters with their exercises, and dialogues played as comics.
// Someone may type more of the sentence than the blank: « une amie gentille » for « gentille »
const within = (prompt, typed, answer) => { const full = ` ${bare(prompt.replace(/_+/, answer))} `, t = ` ${bare(typed)} `; return prompt.includes('___') && full.includes(t) && t.includes(` ${bare(answer)} `) ? (plainText(typed).includes(plainText(answer)) ? 'same' : 'near') : ''; };
const ENCORE = {
  chapter(c, open) {
    const d = h(`<details class="chapter"${open ? ' open' : ''}><summary><b>${esc(c.title)}</b> <small>${c.module}</small></summary><p>${esc(c.explanation)}</p><ul></ul><p class="instead"><s lang="fr">${esc(c.contrast.mistake)}</s> <b lang="fr">${esc(c.contrast.preferred)}</b></p><div class="tries"></div></details>`);
    c.examples.forEach(x => { const li = h(`<li><span><b lang="fr">${esc(x.fr)}</b> <small>${esc(x.en)}</small></span></li>`); li.append(PART.hear(x.fr)); $(d, 'ul').append(li); });
    c.exercises.forEach(q => $(d, '.tries').append(ENCORE.exercise(q)));
    return d;
  },
  // One question with a box to type in. It says why, forgives accents, and shows the answer when asked.
  exercise(q) {
    const f = h(`<form class="try"><label for="${q.id}">${esc(q.prompt)}${q.hint ? `<small lang="en">${esc(q.hint)}</small>` : ''}</label><div class="row"><input id="${q.id}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr"><button>Check</button><button type="button" class="show">Show me</button></div><p class="say" role="status"></p></form>`), say = $(f, '.say');
    f.onsubmit = e => { e.preventDefault(); const v = $(f, 'input').value; if (!v.trim()) return; const how = q.answers.map(a => match(v, a) || within(q.prompt, v, a)); say.textContent = how.includes('same') ? `Yes. ${q.feedback}` : how.includes('near') ? `Yes, but mind the accents: ${q.answers[0]}. ${q.feedback}` : 'That is not the answer here. Try again, or tap Show me.'; };
    $(f, '.show').onclick = () => { say.textContent = `${q.solution}${/[.?!]$/.test(q.solution) ? '' : '.'} ${q.feedback}`; speak(q.solution); };
    return f;
  },
  offer(o) {
    const c = COURSE.dialogues[o.id], b = h(`<div class="offer"><svg viewBox="0 0 200 200" aria-hidden="true">${ART.person(o.partner, 'warm')}</svg><p><b>${esc(c.title)}</b><br>A conversation to act out. ${esc(c.context)}</p><button>Play it</button></div>`);
    $(b, 'button').onclick = () => { const box = ENCORE.dialogue(c, o.partner); b.replaceWith(box); box.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' }); };
    return b;
  },
  // Your partner's lines appear; yours you say first, then compare with one good way to say it.
  dialogue(c, who) {
    const box = h(`<section class="scene"><h2>${esc(c.title)}</h2><p>${esc(c.context)} Say your lines out loud if you can, or just show them.</p><div class="strip"></div></section>`), strip = $(box, '.strip'), bg = ['#ffcf33', '#3cc6ea', '#ff7fae', '#4fd694', '#ff8b3d'];
    const steps = [...c.turns.map(t => ({ ...t, mine: t.speaker === c.you })), { fr: c.surprise.fr, en: c.surprise.en, shock: true }, { fr: c.surprise.reply.fr, en: c.surprise.reply.en, cue: 'Answer that!', mine: true }];
    const step = i => {
      const t = steps[i], p = h(`<article class="panel" style="--p:${bg[i % 5]}"><svg viewBox="0 0 300 230" aria-hidden="true"><g transform="${t.shock ? 'translate(10 34) scale(1.3)' : i % 3 === 1 ? 'translate(28 66) scale(.86)' : i % 3 === 2 ? 'translate(98 40) scale(1)' : 'translate(64 40) scale(.95)'}">${ART.person(who, t.shock ? 'shock' : t.mine ? 'busy' : 'warm')}</g></svg><div class="talk"></div></article>`), talk = $(p, '.talk');
      const go = label => { const o = h(`<div class="opts"><button>${label}</button></div>`); p.append(o); return $(o, 'button'); };
      const onward = () => { if (i + 1 < steps.length) { const b = go(steps[i + 1].shock ? 'Then something unexpected happens' : 'Go on'); b.onclick = () => { b.parentElement.remove(); step(i + 1); }; } else strip.after(PART.pop(h(`<div class="solo"><h3>Now on your own</h3><p>${esc(c.task.prompt)}</p><ul>${c.task.check.map(x => `<li>${esc(cap(x.replace(/\.$/, '')))}</li>`).join('')}</ul></div>`))); };
      if (t.mine) { talk.append(h(`<p class="cap">${esc(t.cue || `Say: “${t.en}”`)}</p>`)); const b = go('Show one way to say it'); b.onclick = () => { b.parentElement.remove(); talk.append(PART.bubble(t.fr, t.en, 'me')); speak(t.fr); onward(); $(p, '.opts button')?.focus({ preventScroll: true }); }; }
      else { talk.append(PART.bubble(t.fr, t.en)); speak(t.fr); onward(); }
      strip.append(p); PART.pop(p); if (i) p.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' });
    };
    step(0); return box;
  },
};
