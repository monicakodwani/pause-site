// The big embroidery, drawn one cross-stitch at a time. Original drawing, made of rules instead of an image.
const W = 48, H = 30, S = 20;
const noise = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
const hill = x => 14.6 + Math.pow((x - 8) / 5.2, 2) * .62;
const meadow = x => 23 + Math.sin(x / 5.5) * 1.3 - (x > 36 ? (x - 36) * .22 : 0);
const pick = (list, t) => list[Math.max(0, Math.min(list.length - 1, Math.floor(t)))];
const inBlob = (x, y, blobs) => blobs.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1);

function threadAt(x, y) {
  const n = noise(x, y);
  if (y >= meadow(x)) {
    if (y - meadow(x) > 1 && n > .9) return n > .965 ? '#fff3e0' : n > .93 ? '#ffd23f' : '#ff4f81';
    return pick(['#1f9d63', '#178a5b', '#127552', '#0f6549'], (y - meadow(x)) / 2 + n * .9);
  }
  if (inBlob(x, y, [[1.5, 12, 1.9, 2.6], [14.5, 14.5, 1.5, 1.9]])) return n > .5 ? '#0f7a4f' : '#138a55';
  if (y >= hill(x)) {
    if (Math.abs(x - (8 + (y - 15) * .55 + Math.sin(y) * .7)) < .9) return '#ffd9a0';
    return pick(['#8fd14f', '#6fc04a', '#4fae4c', '#36994f'], (y - hill(x)) / 2 + n * .8);
  }
  // The kite string, from the hill to the kite
  if (y > 6 && y < 15 && x === Math.round(19 - Math.pow((y - 6) / 9, 1.6) * 5)) return '#fff3e0';
  const sun = Math.hypot(x - 41, y - 16.4);
  if (y < 17) {
    if (sun < 4.4) return sun < 2.8 ? '#ffd23f' : '#ffb02e';
    if (inBlob(x, y, [[27, 5.5, 3.6, 1.2], [28.5, 4.4, 1.9, 1.3], [6, 4.5, 3.2, 1.1], [4.6, 3.6, 1.7, 1.2]])) return n > .8 ? '#ffe3ea' : '#ffffff';
    return pick(['#138fb0', '#1ea3bd', '#3ab9c6', '#74cfca', '#ffc3a0', '#ff9e8a'], y / 2.9 + n * .55);
  }
  if (Math.abs(x - 41) < 3.6 - (y - 17) * .35 && n > .35) return '#ffc24a';
  return n > .9 ? '#9be3ee' : pick(['#1c6fc4', '#1a61b3', '#174f9c'], (y - 17) / 2.2 + n * .6);
}

function drawStitch(c, x, y, color, size = S) {
  const a = size * .17, b = size - a, X = x * size, Y = y * size;
  c.lineCap = 'round'; c.lineWidth = size * .34;
  const leg = (x1, y1, x2, y2, col) => { c.strokeStyle = col; c.beginPath(); c.moveTo(X + x1, Y + y1); c.lineTo(X + x2, Y + y2); c.stroke(); };
  leg(a, a, b, b, `color-mix(in srgb, ${color} 80%, #1a0830)`);
  leg(a, b, b, a, color);
  c.lineWidth = size * .07;
  leg(a + size * .12, b - size * .2, b - size * .2, a + size * .12, `color-mix(in srgb, ${color} 65%, white)`);
}
function drawLinen(c, x, y) {
  c.fillStyle = '#ffeef2'; c.fillRect(x * S, y * S, S, S);
  c.fillStyle = '#e9b9c8'; c.beginPath(); c.arc(x * S + S / 2, y * S + S / 2, S * .09, 0, 7); c.fill();
}
const patchColor = (hole, x, y) => { const ch = hole.rows[y][x]; return ch === '.' ? threadAt(hole.at[0] + x, hole.at[1] + y) : hole.colors[ch]; };

// A mended piece is its own small drawing, so that it can move over the background
function drawPiece(hole, upTo = Infinity) {
  const n = hole.rows.length, el = document.createElement('canvas'); el.width = el.height = n * S; const c = el.getContext('2d');
  for (let k = 0; k < Math.min(upTo, n * n); k++) { const y = Math.floor(k / n), x = k % n, ch = hole.rows[y][x]; if (ch !== '.') { c.fillStyle = '#5e1741'; c.fillRect(x * S, y * S, S, S); drawStitch(c, x, y, hole.colors[ch]); } }
  el.className = 'piece ' + (hole.life || ''); el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `left:${hole.at[0] / W * 100}%;top:${hole.at[1] / H * 100}%;width:${n / W * 100}%;height:${n / H * 100}%`;
  return el;
}

function drawScene(canvas, holes, isMended) {
  canvas.width = W * S; canvas.height = H * S;
  const c = canvas.getContext('2d');
  c.fillStyle = '#5e1741'; c.fillRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const hole = holes.find(h => x >= h.at[0] && y >= h.at[1] && x < h.at[0] + h.rows.length && y < h.at[1] + h.rows.length);
    if (!hole) drawStitch(c, x, y, threadAt(x, y));
    else if (isMended(hole)) drawStitch(c, x, y, threadAt(x, y));
    else drawLinen(c, x, y);
  }
}
