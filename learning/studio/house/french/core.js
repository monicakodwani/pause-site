// Shared helpers: text, state, sound. Nothing here knows about a particular lesson.
const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, still() ? Math.min(ms, 120) : ms));

const LESSON = window.LESSONS['ou-est-le-chat'];
const COURSE = window.COURSE; // the parts of the French curriculum this lesson points to, picked out by build.mjs
const KEY = 'studio.french.ou-est-le-chat';
const state = {
  cat: { g: 'm', coat: 'roux', size: 'petit', trait: 'curieux', nom: 'Pamplemousse' },
  found: false, quiet: false, slow: false, voice: '', page: 0, seen: {}, known: {}, hooks: {}, stage: {}, trail: {}, deck: 'story', paper: /^en-(US|CA)|^es-MX/.test(navigator.language) ? 'letter' : 'a4',
};
try { const old = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k in state) if (old[k]) state[k] = typeof state[k] === 'object' ? { ...state[k], ...old[k] } : old[k]; } catch { /* a private window: start fresh */ }
// A saved cat may use a word the lesson no longer has
for (const [k, key] of [['couleur', 'coat'], ['taille', 'size'], ['trait', 'trait']]) if (!LESSON.words[k].some(w => w.id === state.cat[key])) state.cat[key] = LESSON.words[k][0].id;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* nothing to do */ } };

// The English line that sits under French. The footer button hides these all at once.
const tr = (en, tag = 'small') => `<${tag} class="tr" lang="en">${esc(say(en))}</${tag}>`;

// Fills in a lesson sentence for this cat. {a|b} is un chat | une chatte; see "notation" in the lesson file.
const word = (kind, id, g = state.cat.g) => LESSON.words[kind].find(w => w.id === id)[g];
const FILL = {
  nom: () => state.cat.nom,
  couleur: g => word('couleur', state.cat.coat, g), taille: g => word('taille', state.cat.size, g), trait: g => word('trait', state.cat.trait, g),
  autre: g => word('couleur', state.cat.coat === 'noir' ? 'blanc' : 'noir', g),
  couleurEn: () => word('couleur', state.cat.coat, 'en'), tailleEn: () => word('taille', state.cat.size, 'en'), traitEn: () => word('trait', state.cat.trait, 'en'), autreEn: () => word('couleur', state.cat.coat === 'noir' ? 'blanc' : 'noir', 'en'),
};
const swap = (t, out, g = state.cat.g) => {
  const first = /^\{(taille|autre)(En)?\}/.test(t);
  const s = t.replace(/\{([^}|]*)(?:\|([^}]*))?\}/g, (_, a, b) => b === undefined ? out(FILL[a](g), a === 'nom' || a.endsWith('En') ? null : FILL[a](g === 'm' ? 'f' : 'm')) : out(g === 'm' ? a : b, g === 'm' ? b : a));
  return first ? s.replace(/^(\W*)(\p{L})/u, (_, x, c) => x + c.toUpperCase()) : s;
};
const say = (t, g) => swap(t, x => x, g);
// The widest of several texts, and the widest this sentence can get, whichever cat is chosen
const ruler = document.createElement('canvas').getContext('2d'); ruler.font = '700 20px Nunito, system-ui, sans-serif';
const widest = list => list.map(t => [ruler.measureText(t).width, t]).sort((a, b) => b[0] - a[0])[0][1];
const longest = t => {
  const now = state.cat, W = LESSON.words, all = new Set();
  for (const g of ['m', 'f']) for (const c of W.couleur) for (const z of W.taille) for (const p of W.trait) { state.cat = { ...now, g, coat: c.id, size: z.id, trait: p.id }; all.add(say(t)); }
  state.cat = now; return widest([...all]);
};
// The same sentence as HTML, with the letters that depend on the cat's gender marked.
const rich = t => {
  const parts = [];
  const s = esc(cap(swap(t, (now, other) => {
    if (other == null || now === other) return now;
    let i = 0; while (i < now.length && now[i] === other[i]) i++;
    if (i === now.length) return now;
    parts.push(now.slice(i)); return `${now.slice(0, i)}\u0001${now.slice(i)}\u0002`;
  })));
  return s.replace(/\u0001/g, '<b class="end">').replace(/\u0002/g, '</b>');
};

// French speech, from the voices already on the reader's device. Nothing is recorded or sent.
// Macs also list joke voices, so those go last, and the most natural ones go first.
const JOKES = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i;
const voices = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^fr/i.test(v.lang)).map(v => [(JOKES.test(v.name) ? -9 : 0) + (/premium|enhanced|natural|google/i.test(v.name) ? 3 : 0) + (/fr.FR/i.test(v.lang) ? 2 : 0) + (/audrey|aur[eé]lie|thomas|am[eé]lie/i.test(v.name) ? 1 : 0), v]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
const voice = () => { const v = voices(); return v.find(x => x.voiceURI === state.voice) || v[0]; };
const hush = () => window.speechSynthesis?.cancel();
let telling = 0;
// Reads sentences one after another. part(i) runs as each begins, word(i, letter) as each word begins, end() after the last.
const tell = (list, { part, word, end } = {}) => {
  const v = voice(), id = ++telling; if (!v) return false; hush();
  list.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t.replace(/[«»…]/g, ' ')); u.voice = v; u.lang = v.lang; u.rate = state.slow ? .62 : .88; const on = f => e => { if (id === telling) f?.(i, e.charIndex); }; u.onstart = on(part); u.onboundary = on(word); if (i === list.length - 1) u.onend = on(end); speechSynthesis.speak(u); });
  return true;
};
const speak = t => tell([t]);
// Sound settings, and help for a device without a French voice
const soundPanel = () => {
  const list = voices(), box = h(`<div class="ideabox soundbox"><h2>Sound</h2>${list.length ? `<label>Voice <select>${list.map(v => `<option value="${esc(v.voiceURI)}"${v === voice() ? ' selected' : ''}>${esc(v.name.replace(/\s*\(.*$/, ''))} (${esc(v.lang.slice(-2))})</option>`).join('')}</select></label><div class="row speed" role="group" aria-label="Speed"><button data-v="">Normal</button><button data-v="1">Slow</button></div><button class="go">Say bonjour</button>`
    : '<p>This device has no French voice yet. It is free to add one.</p><p><b>On a Mac:</b> open System Settings, then Accessibility, then Spoken Content (newer Macs call it Read & Speak). Open the list of system voices, choose Manage Voices, and add a French one.</p><p>Or open this page in Chrome, which usually brings its own.</p><button class="go">Check again</button>'}</div>`);
  const d = openDialog(box);
  if (!list.length) { $(box, '.go').onclick = () => { d.close(); soundPanel(); }; return; }
  const draw = () => $$(box, '.speed button').forEach(b => b.setAttribute('aria-pressed', !!b.dataset.v === state.slow)), hello = () => speak('Bonjour ! Ça va ?');
  $(box, 'select').onchange = e => { state.voice = e.target.value; save(); hello(); }; $(box, '.speed').onclick = e => { if (e.target.dataset.v == null) return; state.slow = !!e.target.dataset.v; save(); draw(); hello(); }; $(box, '.go').onclick = hello; draw();
};
const aloud = t => { if (!speak(t)) soundPanel(); };

// Compares a typed answer: 'same', 'near' (only accents differ) or ''
const plainText = t => t.toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}' ]/gu, ' ').replace(/\s+/g, ' ').trim();
const bare = t => plainText(t).normalize('NFD').replace(/\p{M}/gu, '');
const match = (a, b) => plainText(a) === plainText(b) ? 'same' : bare(a) === bare(b) ? 'near' : '';

// Sheet: a small panel used for the idea and for prints
const openDialog = body => {
  const d = h('<dialog><button class="x" aria-label="Close">✕</button><div class="in"></div></dialog>');
  $(d, '.in').append(...[].concat(body)); $(d, '.x').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove();
  document.body.append(d); d.showModal(); return d;
};
