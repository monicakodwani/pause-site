// What every game shares: rounds, undo, hints, sound and saving. A game never has to think about these.
{
const $ = id => document.getElementById(id), KEY = 'puzzle-room', calm = matchMedia('(prefers-reduced-motion: reduce)').matches, all = window.PUZZLE_ROOM.games;
let saved = { done: {}, at: {}, sound: true };
try { saved = { ...saved, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage is optional */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage is optional */ } };

let audio;
function sound(step, wait = 0) {
  if (!saved.sound) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    const t = audio.currentTime + wait, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'triangle'; o.frequency.value = 262 * 2 ** ([0, 2, 4, 7, 9][((step % 5) + 5) % 5] / 12 + Math.floor(step / 5));
    g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .35); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .4);
  } catch { /* no sound on this device */ }
}

let id, game, rules, view, list, k, round, past, state, help, show, api, turn = 0;
function open() {
  id = Object.hasOwn(all, location.hash.slice(1)) ? location.hash.slice(1) : 'party'; game = all[id]; rules = Rules[id]; view = GAMES[id]; list = [...game.rounds, ...(game.fresh || []).map(r => ({ ...r, fresh: true }))]; // the fresh ones are made up on the spot
  document.body.dataset.game = id; document.title = game.title; $('title').textContent = game.title;
  begin(Math.min(saved.at[id] || 0, list.length - 1));
}
// A fresh round is dealt from a number. The number is kept until the round is solved, so it is still there after a break
function deal(n) {
  const r = list[n]; if (!r.fresh) return r;
  const seeds = saved.seeds ||= {}, now = new Date();
  if (r.daily) return rules.deal(r, Rules.seeded(now.getFullYear() * 10000 + now.getMonth() * 100 + now.getDate()), game);
  return rules.deal(r, Rules.seeded(seeds[id + n] ||= 1 + Math.floor(Math.random() * 2 ** 30)), game);
}
const goal = () => say(round.goal || game.goal);
function begin(n) {
  round = n === k && round && past && !rules.won(state, round) && $('board').dataset.for === id + n ? round : deal(n); k = n; $('board').dataset.for = id + n; saved.at[id] = k; save(); past = []; help = null; state = rules.start(round);
  $('extra').replaceChildren(); $('say').style.minHeight = ''; $('board').innerHTML = view.scene(round, game) + '<g id="bubble"></g>'; FX.hush(); $('scene').classList.remove('won');
  $('board').onpointermove = null; const mine = ++turn; // a slow reply from an earlier round must not land in this one
  api = { round, game, $, calm, memory: saved.memory ||= {}, keep: save, extra: $('extra'), sound, any: list => list[Math.floor(Math.random() * list.length)], get state() { return state; }, get help() { return help; }, say: t => { if (mine === turn) say(t); }, go: to => { if (mine === turn) go(to); },
    tap(what, fn) { const el = $(what), act = () => { if (!rules.won(state, round)) { help = null; buttons(); fn(); } }; el.addEventListener('click', act); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } }); },
    shake(what) { const el = $(what); if (calm) return; el.classList.remove('shake'); el.getBoundingClientRect(); el.classList.add('shake'); } }; show = view.play(api);
  $('rounds').replaceChildren(...game.rounds.map((r, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.title = r.name; b.setAttribute('aria-label', `Round ${i + 1}: ${r.name}${saved.done[id + i] ? ', solved' : ''}`); b.setAttribute('aria-current', i === k); b.classList.toggle('done', !!saved.done[id + i]); b.addEventListener('click', () => begin(i)); return b; }));
  $('more').hidden = !game.fresh; $('more').setAttribute('aria-current', !!round.fresh); $('fresh').hidden = !round.fresh;
  $('fresh').replaceChildren(...list.flatMap((r, i) => { if (!r.fresh) return []; const b = document.createElement('button'); b.textContent = r.label; b.setAttribute('aria-current', i === k); b.addEventListener('click', () => begin(i)); return [b]; }));
  $('round').textContent = round.name; goal(); show(state, 'start'); buttons();
}
// The text keeps the most room it has needed, so nothing below it jumps back and forth
const say = t => { const p = $('say'); p.textContent = t; requestAnimationFrame(() => { p.style.minHeight = Math.max(parseFloat(p.style.minHeight) || 0, p.offsetHeight) + 'px'; }); }; // a frame later, once every piece has its place, or they would all fly in from the corner
addEventListener('resize', () => { $('say').style.minHeight = ''; });
function go(to) {
  past.push(state); state = to; help = null; goal(); show(state);
  if (rules.won(state, round)) return win();
  buttons();
}
function buttons() {
  const won = rules.won(state, round), last = k === list.length - 1;
  $('undo').disabled = !past.length; $('restart').disabled = !past.length; $('hint').textContent = help ? 'Do it for me' : 'Help me';
  $('tools').hidden = won; $('next').hidden = !won; $('next').textContent = round.fresh && !round.daily ? 'Deal a new one' : last ? 'Pick another puzzle' : list[k + 1].fresh ? 'Now a new one every time' : `Next: ${list[k + 1].name}`;
}
function win() {
  if (round.fresh) delete saved.seeds[id + k]; else { saved.done[id + k] = true; $('rounds').children[k].classList.add('done'); }
  save(); $('scene').classList.add('won'); for (let i = 0; i < 7; i++) sound([0, 2, 4, 5, 7, 9, 10][i], .15 + i * .09);
  let extra = '';
  if (rules.moves && id !== 'frogs' && id !== 'pip') { const best = Rules.solve(rules, rules.start(round), round).length; extra = past.length === best ? ` You did it in ${best} moves, and nobody can do better.` : ` That took ${past.length} moves. It can be done in ${best}.`; }
  say((api.result || '') + (round.learn || '') + extra); buttons(); $('next').focus({ preventScroll: true });
}
function hint() {
  if (help) { const h = help; help = null; if (h.back) { past.length = h.back; state = h.to; show(state); say('Here is where it was still possible. Try another way from here.'); buttons(); } else if (id === 'pip') { h.act(); } else go(h.to); return; }
  const find = s => rules.nudge ? rules.nudge(s, round, game.names) : (Rules.solve(rules, s, round) || [null])[0];
  if (id === 'pip' && rules.over(state)) help = { back: 0 }; else help = find(state);
  if (help?.tap) { const { tap } = help; help.act = () => tap.forEach(f => $(f).dispatchEvent(new Event('click'))); } // against Pip the tap itself is the move, because Pip answers it
  if (!help || 'back' in help) { // no way to win from here: go back to the last place where there was
    let b = past.length - 1; while (b > 0 && !find(past[b])) b--;
    help = { back: b, to: past[b] };
    past.length ? say(`${id === 'pip' ? 'Someone who never slips would beat you from here.' : "This can't be won from here any more."} I can take you back ${past.length - b === 1 ? 'one step' : past.length - b + ' steps'} to where it still could.`) : say('');
    $('hint').textContent = 'Take me back'; return;
  }
  say(help.say); buttons(); show(state, 'say');
}
$('hint').addEventListener('click', hint);
$('undo').addEventListener('click', () => { state = past.pop(); help = null; goal(); show(state, 'undo'); buttons(); });
$('restart').addEventListener('click', () => begin(k));
$('more').addEventListener('click', () => { if (!round.fresh) begin(game.rounds.length); });
$('next').addEventListener('click', () => { if (round.fresh && !round.daily) begin(k); else if (k < list.length - 1) begin(k + 1); else { location.href = $('home').href; } });
const soundLabel = () => { $('sound').textContent = saved.sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', saved.sound); };
$('sound').addEventListener('click', () => { saved.sound = !saved.sound; save(); soundLabel(); });
if (window.STUDIO_HOME) { $('home').href = window.STUDIO_HOME; $('home').hidden = false; }
FX.attach($('air')); soundLabel(); addEventListener('hashchange', open); open();
}
