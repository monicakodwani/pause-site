// The rules of the puzzle, with no drawing. Used by the page and by the tests.
// A cell is 0 (untouched), 1 (stitched) or 2 (marked empty). A line is 'r0', 'r1' ... for rows and 'c0', 'c1' ... for columns.
globalThis.Logic = (() => {
  const runs = line => line.map(x => x === 1 ? 1 : 0).join('').split(/0+/).filter(Boolean).map(s => s.length);
  const solutionOf = rows => rows.flatMap(r => [...r].map(ch => ch === '.' ? 0 : 1));
  const lineNames = n => ['r', 'c'].flatMap(k => Array.from({ length: n }, (_, i) => k + i));
  const cellsOf = (name, n) => Array.from({ length: n }, (_, i) => name[0] === 'r' ? name.slice(1) * n + i : i * n + +name.slice(1));
  const clueOf = (name, solution, n) => runs(cellsOf(name, n).map(i => solution[i]));
  const lineDone = (name, cells, solution, n) => String(runs(cellsOf(name, n).map(i => cells[i]))) === String(clueOf(name, solution, n));

  // Every way the clue can be laid along a line of this length
  function layouts(clue, length) {
    if (!clue.length) return [Array(length).fill(0)];
    const [first, ...rest] = clue, need = rest.reduce((a, b) => a + b + 1, 0), all = [];
    for (let start = 0; start + first + need <= length; start++) {
      const head = [...Array(start).fill(0), ...Array(first).fill(1), ...(rest.length ? [0] : [])];
      for (const tail of layouts(rest, length - head.length)) all.push([...head, ...tail]);
    }
    return all;
  }

  // Squares that must be empty because their row or column already has all its stitches
  function withDots(cells, solution, n) {
    const out = [...cells];
    for (const name of lineNames(n)) if (lineDone(name, cells, solution, n)) for (const i of cellsOf(name, n)) if (!out[i]) out[i] = 2;
    return out;
  }

  // The easiest next step that follows from the numbers alone, or the lines holding a mistake
  function hint(cells, solution, n) {
    const wrong = cells.findIndex((v, i) => (v === 1 && !solution[i]) || (v === 2 && solution[i]));
    if (wrong >= 0) return { kind: 'wrong', cells: [wrong], line: 'r' + Math.floor(wrong / n) };
    const known = withDots(cells, solution, n), found = [];
    for (const name of lineNames(n)) {
      const at = cellsOf(name, n), clue = clueOf(name, solution, n);
      const fits = layouts(clue, n).filter(l => l.every((v, k) => !known[at[k]] || (known[at[k]] === 1) === (v === 1)));
      const same = at.map((i, k) => known[i] || !fits.every(l => l[k] === fits[0][k]) ? 0 : fits[0][k] ? 1 : 2);
      if (!same.some(Boolean)) continue;
      const exact = clue.reduce((a, b) => a + b, clue.length - 1) === n, stitched = same.filter(v => v === 1).length;
      found.push({ kind: exact ? 'exact' : fits.length === 1 ? 'one' : stitched ? 'overlap' : 'empty', line: name, clue, set: at.map((i, k) => [i, same[k]]).filter(x => x[1]), score: (exact ? 100 : 0) + stitched * 5 + same.filter(Boolean).length });
    }
    return found.sort((a, b) => b.score - a.score)[0];
  }
  return { runs, solutionOf, lineNames, cellsOf, clueOf, lineDone, layouts, withDots, hint };
})();
