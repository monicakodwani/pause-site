// The rules of each game with no drawing, shared by the page, the hints and the tests.
// moves(state, round) lists every legal move as { to, say }. A state is never changed, only replaced.
globalThis.Rules = (() => {
  const same = JSON.stringify, clone = structuredClone;

  const river = {
    start: r => ({ boat: 0, at: r.who.map(() => 0) }),
    trouble(r, at, boat) { // What goes wrong with everyone where they are, if anything
      for (const side of [0, 1]) {
        const here = r.who.filter((_, i) => at[i] === side);
        if (r.rower && side !== boat) for (const [a, b] of r.eats) if (here.includes(a) && here.includes(b)) return { a, b, side };
        if (r.outnumber) { const [a, b] = r.outnumber, count = x => here.filter(h => h === x).length; if (count(b) && count(a) > count(b)) return { a, b, side }; }
      }
    },
    row(s, r, aboard) { const at = s.at.map((v, i) => aboard.includes(i) ? 1 - v : v); return { boat: 1 - s.boat, at }; },
    moves(s, r) {
      const here = s.at.flatMap((v, i) => v === s.boat ? [i] : []), sets = [...(r.rower ? [[]] : []), ...here.map(i => [i]), ...(r.seats > 1 ? here.flatMap((i, k) => here.slice(k + 1).map(j => [i, j])) : [])];
      const seen = new Set();
      return sets.flatMap(aboard => {
        const names = aboard.map(i => r.who[i]).sort().join('+'); if (seen.has(names)) return []; seen.add(names);
        const to = river.row(s, r, aboard); if (river.trouble(r, to.at, to.boat)) return [];
        return [{ to, aboard, say: aboard.length ? `Try ${s.boat ? 'bringing back' : 'taking'} ${list(aboard.map(i => r.who[i]))}.` : 'Row back on your own.' }];
      });
    },
    won: s => s.at.every(v => v === 1),
    key: (s, r) => s.boat + s.at.map((v, i) => r.who[i] + v).sort().join(),
  };
  const list = who => { const n = {}; for (const w of who) n[w] = (n[w] || 0) + 1; return Object.entries(n).map(([w, k]) => k > 1 ? `two ${{ mouse: 'mice', cat: 'cats' }[w] || w}` : `the ${w}`).join(' and '); };

  const frogs = {
    start: r => ({ row: [...Array(r.left).fill(1), 0, ...Array(r.right).fill(-1)] }),
    target({ row }, i) { const d = row[i]; if (!d) return -1; if (row[i + d] === 0) return i + d; return row[i + d] === -d && row[i + 2 * d] === 0 ? i + 2 * d : -1; },
    hop(s, i) { const row = [...s.row], t = frogs.target(s, i); row[t] = row[i]; row[i] = 0; return { row }; },
    moves: s => s.row.flatMap((_, i) => frogs.target(s, i) < 0 ? [] : [{ to: frogs.hop(s, i), from: i, say: `Look at the ${s.row[i] > 0 ? 'orange' : 'pink'} frog on pad ${i + 1}. It can ${Math.abs(frogs.target(s, i) - i) > 1 ? 'leap' : 'step'}.` }]),
    won: (s, r) => same(s.row) === same([...Array(r.right).fill(-1), 0, ...Array(r.left).fill(1)]),
  };

  // Places to pour: 0, 1, 2 are jugs, 'tap' is the barrel, 'out' is the plant
  const potions = {
    start: r => ({ in: [...r.start] }),
    pour(s, r, from, to) {
      const v = [...s.in];
      if (from === 'tap') v[to] = r.sizes[to]; else if (to === 'out') v[from] = 0;
      else { const a = Math.min(v[from], r.sizes[to] - v[to]); v[from] -= a; v[to] += a; }
      return { in: v };
    },
    moves(s, r) {
      const jugs = r.sizes.map((_, i) => i), name = i => `the ${r.sizes[i]}`;
      const pairs = [...jugs.flatMap(a => jugs.filter(b => b !== a).map(b => [a, b])), ...(r.tap ? jugs.flatMap(j => [['tap', j], [j, 'out']]) : [])];
      return pairs.map(([a, b]) => ({ to: potions.pour(s, r, a, b), pair: [a, b], say: a === 'tap' ? `Fill ${name(b)} from the barrel.` : b === 'out' ? `Empty ${name(a)} onto the plant.` : `Pour ${name(a)} into ${name(b)}.` })).filter(m => same(m.to) !== same(s));
    },
    won: (s, r) => { const left = [...s.in]; return r.want.every(w => { const i = left.indexOf(w); if (i < 0) return false; left.splice(i, 1); return true; }); },
  };

  const cake = {
    start: r => ({ on: clone(r.stands) }),
    can: (s, a, b) => a !== b && s.on[a].length > 0 && (!s.on[b].length || s.on[b].at(-1) > s.on[a].at(-1)),
    move(s, a, b) { const on = clone(s.on); on[b].push(on[a].pop()); return { on }; },
    moves: s => [0, 1, 2].flatMap(a => [0, 1, 2].filter(b => cake.can(s, a, b)).map(b => ({ to: cake.move(s, a, b), pair: [a, b], say: `Move the top layer from the ${['left', 'middle', 'pink'][a]} stand to the ${['left', 'middle', 'pink'][b]} one.` }))),
    won: s => !s.on[0].length && !s.on[1].length,
  };

  // Every fish game against Pip. A state holds one number per row: how many fish are left, or for the washing line, which ones (as bits).
  // kind: none (take from one row), 'rotten' (the same, but the last fish loses), 'tin' (Chomp) or 'line' (Kayles)
  const known = new Map(), rotten = r => r.kind === 'rotten' || r.kind === 'tin';
  const pip = {
    wide: r => r.wide || r.rows, // how many fish each row began with
    start: r => ({ rows: [...r.rows], last: null }),
    there: (s, r, row, k) => r.kind === 'line' ? !!(s.rows[row] >> k & 1) : k < s.rows[row],
    // What is left after taking fish k of a row (and, on the line, its neighbor k2)
    take: (s, r, row, k, by, k2 = k) => ({ last: by, rows: s.rows.map((n, i) => r.kind === 'tin' ? (i >= row ? Math.min(n, k) : n) : i !== row ? n : r.kind === 'line' ? n & ~(1 << k | 1 << k2) : k) }),
    moves(s, r, by) {
      const list = []; s.rows.forEach((_, row) => { for (let k = 0; k < pip.wide(r)[row]; k++) if (pip.there(s, r, row, k)) for (const k2 of r.kind === 'line' && pip.there(s, r, row, k + 1) ? [k, k + 1] : [k]) list.push({ row, k, k2, to: pip.take(s, r, row, k, by, k2) }); });
      return list;
    },
    winning(rows, r) { // can whoever moves next force a win?
      const key = (r.kind || '') + rows; if (!known.has(key)) known.set(key, rows.every(n => !n) ? rotten(r) : pip.moves({ rows }, r).some(m => !pip.winning(m.to.rows, r)));
      return known.get(key);
    },
    left: (s, r) => s.rows.reduce((n, x) => n + (r.kind === 'line' ? x.toString(2).split('1').length - 1 : x), 0),
    best(s, r, by) { // a winning move if there is one, or else the smallest, in the hope of a mistake
      const all = pip.moves(s, r, by); return all.find(m => !pip.winning(m.to.rows, r)) || all.sort((a, b) => pip.left(b.to, r) - pip.left(a.to, r))[0];
    },
    over: s => s.rows.every(n => !n),
    won: (s, r) => pip.over(s) && (s.last === 'you') !== rotten(r),
    nudge(s, r) {
      if (pip.over(s) || !pip.winning(s.rows, r)) return null;
      const m = pip.best(s, r, 'you'), row = `the ${(s.rows.length === 2 ? ['top', 'bottom'] : ['top', 'middle', 'bottom'])[m.row]} row`, n = pip.left(s, r) - pip.left(m.to, r);
      const say = r.kind === 'tin' ? `Take number ${m.k + 1} in ${row}. That clears ${n === 1 ? 'just that one' : `${n} sardines`}.` : r.kind === 'line' ? `Take the ${m.k2 > m.k ? 'two' : 'one'} glowing in ${row}.` : `Take ${n} from ${row}.`;
      return { to: m.to, say, tap: (r.kind === 'line' ? [m.k, m.k2] : [m.k]).map(k => `fish${m.row}-${k}`) };
    },
    // A new start each time, always one that the first player can win
    deal(r, random) {
      const n = (a, b) => a + Math.floor(random() * (b - a + 1)); let rows, wide;
      do {
        if (r.kind === 'tin') { const w = n(4, 7), m = w - n(0, 1); wide = rows = [w, m, Math.max(1, m - n(0, 2))]; }
        else if (r.kind === 'line') { wide = [n(3, 7), n(3, 7)]; rows = wide.map(w => 2 ** w - 1); }
        else wide = rows = [n(1, 5), n(2, 6), n(3, 7)];
      } while (!pip.winning(rows, { kind: r.kind, wide }) || (r.kind !== 'tin' && new Set(rows).size < rows.length));
      return { ...r, rows, wide, name: r.label };
    },
  };

  // Chairs run along the fire side first, window to door, then along the other side
  const party = {
    start: r => ({ seats: Array(r.columns * 2).fill(null) }),
    check: {
      fire: (c, a) => a < c, cool: (c, a) => a >= c, window: (c, a) => a % c === 0, door: (c, a) => a % c === c - 1, middle: (c, a) => a % c > 0 && a % c < c - 1,
      opposite: (c, a, b) => a % c === b % c, beside: (c, a, b) => Math.floor(a / c) === Math.floor(b / c) && Math.abs(a - b) === 1,
      notBeside: (c, a, b) => !party.check.beside(c, a, b), notOpposite: (c, a, b) => a % c !== b % c, sameSide: (c, a, b) => Math.floor(a / c) === Math.floor(b / c), otherSide: (c, a, b) => Math.floor(a / c) !== Math.floor(b / c),
    },
    clue(s, r, clue) { // true, false, or null while someone it mentions is still standing
      const results = clue.is.map(([rule, ...who]) => { const at = who.map(w => s.seats.indexOf(w)); return at.includes(-1) ? null : party.check[rule](r.columns, ...at); });
      return results.includes(false) ? false : results.includes(null) ? null : true;
    },
    seat(s, who, chair) { const seats = [...s.seats], from = seats.indexOf(who), other = seats[chair]; if (from >= 0) seats[from] = other === who ? null : other; seats[chair] = other === who ? null : who; return { ...s, seats }; },
    wrong: (s, r) => r.clues.filter(c => party.clue(s, r, c) === false).length,
    won: (s, r) => s.seats.every(Boolean) && party.wrong(s, r) === (r.fib ? 1 : 0), // with a fib about, exactly one note must be wrong
    answers: new WeakMap(),
    solutions(r) {
      if (party.answers.has(r)) return party.answers.get(r);
      const found = [], seats = Array(r.columns * 2).fill(null);
      (function place(i) {
        const wrong = party.wrong({ seats }, r); if (wrong > (r.fib ? 1 : 0)) return;
        if (i === r.guests.length) { if (!r.fib || wrong) found.push([...seats]); return; }
        for (let k = 0; k < seats.length; k++) if (!seats[k]) { seats[k] = r.guests[i]; place(i + 1); seats[k] = null; }
      })(0);
      party.answers.set(r, found); return found;
    },
    nudge(s, r, names) {
      const [answer] = party.solutions(r), fib = r.fib ? r.clues.findIndex(c => !party.clue({ seats: answer }, r, c)) : -1;
      if (r.fib && s.fib !== fib) return { to: { ...s, fib }, say: `Look hard at note ${fib + 1}. What happens if it isn't true?` };
      const wrong = s.seats.findIndex((w, i) => w && w !== answer[i]);
      if (wrong >= 0) { const seats = [...s.seats]; seats[wrong] = null; return { to: { ...s, seats }, chair: wrong, say: `${names[s.seats[wrong]]} is in the wrong chair.` }; }
      // The next guest is the one with the fewest chairs left that break no clue
      const options = r.guests.filter(g => !s.seats.includes(g)).map(g => ({ g, n: s.seats.filter((w, i) => { if (w) return false; const t = party.seat(s, g, i); return party.wrong(t, r) <= (r.fib ? 1 : 0); }).length, rank: r.clues.findIndex(c => c.is.some(x => x.includes(g))) })).sort((a, b) => a.n - b.n || a.rank - b.rank);
      const { g, n } = options[0], chair = answer.indexOf(g); return { to: party.seat(s, g, chair), chair, say: n === 1 ? `With what you have, there is only one chair left that suits ${names[g]}.` : `Think about ${names[g]} next. Only ${n} chairs fit.` };
    },
    // Makes up a dinner: seat everyone at random, gather notes that are true, and keep only as many as it takes to leave one answer
    deal(r, random, { dinners: d }) {
      const any = list => list[Math.floor(random() * list.length)], mix = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      if (r.daily) r = { ...r, ...any([{ columns: 3 }, { columns: 4 }, { columns: 3, fib: true }]) };
      const c = r.columns, look = Math.floor(random() * 5), name = any(d.names), plain = n => n.length === 2, about = n => n.slice(1).sort().join();
      const orders = []; (function order(done, rest) { if (!rest.length) orders.push(done); for (const x of rest) order([...done, x], rest.filter(y => y !== x)); })([], [...Array(c * 2).keys()]); // each one lists the chair of every guest
      const holds = ([rule, a, b], order) => party.check[rule](c, order[a], order[b]);
      const keep = (list, note) => list.flatMap(([o, wrong]) => { const w = wrong + !holds(note, o); return w > (r.fib ? 1 : 0) ? [] : [[o, w]]; }), count = list => r.fib ? list.filter(([, w]) => w === 1).length : list.length;
      for (;;) {
        const guests = mix(Object.keys(d.short)).slice(0, c * 2), truth = any(orders), notes = [];
        for (const a of guests.keys()) {
          for (const rule in d.one) if (random() < .45) notes.push([rule, a]); // these give a lot away, so they are rarer
          for (const b of guests.keys()) if (a !== b) for (const rule in d.two) if (c < 4 || rule === 'beside' || rule === 'opposite' || random() < .3) notes.push([rule, a, b]); // a big table needs notes that say more
        }
        const pool = mix(notes), picked = [], talked = new Set(); let fits = orders.map(o => [o, 0]);
        const add = n => { picked.push(n); talked.add(about(n)); fits = keep(fits, n); }; // no two notes are about the same guests
        if (r.fib) add(pool.find(n => !holds(n, truth)));
        for (const n of pool) { if (count(fits) === 1 || picked.length > 12) break; if (holds(n, truth) && !talked.has(about(n)) && !(plain(n) && picked.filter(plain).length > 1) && keep(fits, n).length < fits.length) add(n); }
        if (count(fits) !== 1) continue;
        // Drop every note that isn't needed. 'broken' has one bit for each note an order breaks
        const broken = orders.map(o => picked.reduce((bits, n, i) => bits | !holds(n, o) << i, 0)); let use = 2 ** picked.length - 1;
        for (let i = picked.length - 1; i >= (r.fib ? 1 : 0); i--) { const less = use & ~(1 << i); let n = 0; for (const x of broken) { const w = x & less; if (r.fib ? w && !(w & w - 1) : !w) n++; } if (n === 1) use = less; }
        const needed = picked.filter((_, i) => use >> i & 1); if (needed.length > (r.fib ? 7 : 8)) continue;
        const used = new Set(), text = ([rule, a, b]) => { if (b === undefined) return d.one[rule][guests[a]]; const t = any(d.two[rule].filter(t => !used.has(t))) || any(d.two[rule]); used.add(t); return t.replaceAll('{a}', d.short[guests[a]]).replaceAll('{b}', d.short[guests[b]]); };
        return { ...r, name, look, guests, clues: mix(needed).map(n => ({ text: text(n), is: [[n[0], ...n.slice(1).map(i => guests[i])]] })) };
      }
    },
  };

  const stars = {
    size: r => Math.sqrt(r.givens.length), box: n => Math.sqrt(n),
    start: r => ({ v: [...r.givens].map(Number), notes: {} }),
    groups(n) { const b = Math.sqrt(n), all = [...Array(n).keys()]; return [...all.map(y => all.map(x => y * n + x)), ...all.map(x => all.map(y => y * n + x)), ...all.map(k => all.map(j => (Math.floor(k / b) * b + Math.floor(j / b)) * n + k % b * b + j % b))]; },
    put(s, i, x) { const v = [...s.v], notes = { ...s.notes }; v[i] = v[i] === x ? 0 : x; delete notes[i]; if (v[i]) for (const g of stars.groups(Math.sqrt(v.length))) if (g.includes(i)) for (const j of g) if (notes[j]?.includes(x)) notes[j] = notes[j].filter(y => y !== x); return { v, notes }; },
    note(s, i, x) { const now = s.notes[i] || []; return { v: s.v, notes: { ...s.notes, [i]: now.includes(x) ? now.filter(y => y !== x) : [...now, x].sort() } }; },
    won: (s, r) => s.v.join('') === r.answer,
    nudge(s, r) {
      const n = stars.size(r), G = stars.groups(n), wrong = s.v.findIndex((x, i) => x && x !== +r.answer[i]);
      if (wrong >= 0) return { to: { v: s.v.with(wrong, 0), notes: s.notes }, cell: wrong, say: `The ${s.v[wrong]} in the glowing square doesn't belong there.` };
      const can = s.v.map((x, i) => x ? [] : [...Array(n).keys()].map(k => k + 1).filter(x => !G.some(g => g.includes(i) && g.some(j => s.v[j] === x))));
      let i = can.findIndex(c => c.length === 1); if (i >= 0) return { to: stars.put(s, i, can[i][0]), cell: i, say: 'Look at the glowing square. Its row, column and box already hold every number but one.' };
      for (const [k, g] of G.entries()) for (let x = 1; x <= n; x++) { const spots = g.filter(j => can[j].includes(x)); if (spots.length === 1) return { to: stars.put(s, spots[0], x), cell: spots[0], say: `In this ${['row', 'column', 'box'][Math.floor(k / n)]}, ${x} fits nowhere but the glowing square.` }; }
      i = s.v.indexOf(0); return { to: stars.put(s, i, +r.answer[i]), cell: i, say: 'This one needs a longer look. Try the glowing square.' };
    },
  };

  // Letters are listed in the order they were written; the page shuffles how they are laid out
  const post = {
    start: r => ({ pegs: r.letters.map(() => null) }),
    pin(s, letter, peg) { const pegs = [...s.pegs], from = pegs.indexOf(letter), other = pegs[peg]; if (from >= 0) pegs[from] = other === letter ? null : other; pegs[peg] = other === letter ? null : letter; return { pegs }; },
    won: s => s.pegs.every((l, i) => l === i),
    nudge(s, r) {
      const wrong = s.pegs.findIndex((l, i) => l !== null && l !== i); if (wrong >= 0) { const pegs = [...s.pegs]; pegs[wrong] = null; return { to: { pegs }, say: `“${r.letters[s.pegs[wrong]].from}” is on the wrong peg.` }; }
      const next = s.pegs.indexOf(null); return { to: post.pin(s, next, next), say: next ? `What was written soonest after “${r.letters[next - 1].from}”?` : 'Find the one that was written before anything else had happened.' };
    },
  };

  const KINDS = { eat: 'something you could eat', wear: 'something you could wear', music: 'something that makes a sound', tool: 'something you would use with your hands', nature: 'something from outdoors' };
  const magpie = {
    things: { cherry: 'eat', cheese: 'eat', pear: 'eat', ring: 'wear', crown: 'wear', glasses: 'wear', bell: 'music', drum: 'music', key: 'tool', scissors: 'tool', candle: 'tool', leaf: 'nature', shell: 'nature', feather: 'nature', star: 'nature', button: 'wear', spoon: 'tool', dice: 'tool' },
    mix(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    start(r) { const all = magpie.mix(Object.keys(magpie.things)), tray = all.slice(0, r.items), gone = tray.slice(0, r.steal); return { dark: false, tray: magpie.mix(tray), after: magpie.mix(tray.slice(r.steal)), gone, offer: magpie.mix([...gone, ...all.slice(r.items, r.items + 6 - r.steal)]), found: [], out: [] }; },
    steal: s => ({ ...s, dark: true }),
    pick: (s, x) => s.gone.includes(x) ? { ...s, found: [...s.found, x] } : { ...s, out: [...s.out, x] },
    won: s => s.dark && s.found.length === s.gone.length,
    nudge(s) { if (!s.dark) return { to: magpie.steal(s), say: 'Sort the things into groups in your head: food, things to wear, things that make a noise.' }; const x = s.gone.find(g => !s.found.includes(g)); return { to: magpie.pick(s, x), say: `It was ${KINDS[magpie.things[x]]}.` }; },
  };

  // How far each trick is off is measured against 'true', on a slider from 0 to 100
  const eyes = {
    start: () => ({ v: Math.random() < .5 ? 8 + Math.floor(Math.random() * 14) : 82 + Math.floor(Math.random() * 12), shown: false }),
    size: v => .6 + v * .008, // 50 is exactly right
    won: s => s.shown,
    nudge: s => ({ to: { ...s, shown: true }, say: 'Cover everything around the two shapes with your fingers, and compare again.' }),
  };

  // The same seed always deals the same round
  const seeded = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };

  // Shortest way to finish from here, or null if it can't be done
  function solve(rules, state, round) {
    const key = s => rules.key ? rules.key(s, round) : same(s), seen = new Set([key(state)]); let edge = [{ s: state, path: [] }];
    while (edge.length) {
      const next = [];
      for (const { s, path } of edge) {
        if (rules.won(s, round)) return path;
        for (const m of rules.moves(s, round)) { const k = key(m.to); if (!seen.has(k)) { seen.add(k); next.push({ s: m.to, path: [...path, m] }); } }
      }
      edge = next;
    }
    return null;
  }
  return { stars, post, magpie, eyes, river, frogs, potions, cake, pip, party, solve, seeded };
})();
