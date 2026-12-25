// Living scenery: particles on a canvas over the drawing, speech bubbles, and small one-off animations.
// Coordinates are the drawing's own, 400 by 360. Everything stays still for people who ask for less motion.
const FX = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, R = Math.random, any = a => a[Math.floor(R() * a.length)];
  let canvas, c, scale = 1, bits = [], air = null, last = 0, running = false;
  const gravity = (p, t, g) => { p.vy += g * t; p.x += p.vx * t; p.y += p.vy * t; };
  const dot = (p, r = p.r) => { c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); };
  // One entry per kind of particle: how it is born, how it moves and how it is drawn
  const KINDS = {
    confetti: { born: (x, y) => ({ x, y, vx: R() * 340 - 170, vy: -120 - R() * 230, r: 3 + R() * 3, a: R() * 7, life: 2.4, hue: any(['#ffd23f', '#ff5c9d', '#3cc6ea', '#8fd14f', '#fff']) }), step: (p, t) => { gravity(p, t, 300); p.vx *= .985; p.a += t * 7; }, draw: p => { c.fillStyle = p.hue; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.scale(1, Math.cos(p.a * 1.7)); c.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); c.restore(); } },
    ember: { born: () => ({ x: 185 + R() * 30, y: 82, vx: R() * 16 - 8, vy: -14 - R() * 26, r: .8 + R() * 1.3, life: 2.2 }), step: (p, t) => { p.x += (p.vx + Math.sin(p.y / 7) * 9) * t; p.y += p.vy * t; }, draw: p => { c.fillStyle = `rgba(255,190,90,${p.life / 2.2})`; dot(p); } },
    firefly: { born: () => ({ x: R() * 400, y: 110 + R() * 210, a: R() * 7, r: 1.8, life: 5 }), step: (p, t) => { p.a += t * 1.6; p.x += Math.cos(p.a) * 15 * t; p.y += Math.sin(p.a * 1.3) * 11 * t; }, draw: p => { const g = Math.sin(Math.min(1, p.life / 5) * Math.PI) * (.6 + .4 * Math.sin(p.a * 5)); c.fillStyle = `rgba(230,255,130,${g * .25})`; dot(p, 7); c.fillStyle = `rgba(245,255,190,${g})`; dot(p); } },
    splash: { born: (x, y) => ({ x, y, vx: R() * 110 - 55, vy: -40 - R() * 90, r: 1.5 + R() * 2, life: .7 }), step: (p, t) => gravity(p, t, 360), draw: p => { c.fillStyle = '#c9f6ff'; dot(p); } },
    ring: { born: (x, y) => ({ x, y, r: 12, life: .8 }), step: (p, t) => { p.r += 46 * t; }, draw: p => { c.strokeStyle = `rgba(200,245,255,${p.life})`; c.lineWidth = 2; c.beginPath(); c.ellipse(p.x, p.y, p.r, p.r * .36, 0, 0, 7); c.stroke(); } },
    fizz: { born: (x, y, hue) => ({ x: x + R() * 40 - 20, y: y - R() * 8, vy: -16 - R() * 26, a: R() * 7, r: 1.2 + R() * 2.6, life: 1.6, hue: hue || '#fff' }), step: (p, t) => { p.a += 5 * t; p.x += Math.sin(p.a) * 9 * t; p.y += p.vy * t; }, draw: p => { c.globalAlpha = Math.min(1, p.life); c.strokeStyle = p.hue; c.lineWidth = 1.2; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.stroke(); c.globalAlpha = 1; } },
    smoke: { born: (x, y, hue) => ({ x, y, vx: R() * 70 - 35, vy: -30 - R() * 70, r: 8 + R() * 10, life: 1.8, hue }), step: (p, t) => { p.x += p.vx * t; p.y += p.vy * t; p.vx *= .98; p.r += 14 * t; }, draw: p => { c.globalAlpha = Math.max(0, p.life / 1.8) * .55; c.fillStyle = p.hue; dot(p); c.globalAlpha = 1; } },
    flour: { born: (x, y) => ({ x: x + R() * 80 - 40, y, vx: R() * 60 - 30, vy: -8 - R() * 26, r: 2 + R() * 4, life: .8 }), step: (p, t) => { p.x += p.vx * t; p.y += p.vy * t; p.r += 6 * t; }, draw: p => { c.fillStyle = `rgba(255,255,255,${Math.max(0, p.life) * .7})`; dot(p); } },
    sprinkle: { born: () => ({ x: R() * 400, y: 34, vy: 18 + R() * 20, a: R() * 7, r: 2.4, life: 9, hue: any(['#ffd23f', '#ff5c9d', '#fff', '#5b7fa6']) }), step: (p, t) => { p.y += p.vy * t; p.a += t; p.x += Math.sin(p.a) * 10 * t; if (p.y > 268) p.life = 0; }, draw: p => { c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.hue; c.fillRect(-4, -1.3, 8, 2.6); c.restore(); } },
    rocket: { born: (x, y, hue) => ({ x, y, vx: Math.cos(hue.a) * hue.v, vy: Math.sin(hue.a) * hue.v, r: 1.8, life: 1.3, hue: hue.c }), step: (p, t) => { gravity(p, t, 50); p.vx *= .97; p.vy *= .97; }, draw: p => { c.globalAlpha = Math.max(0, p.life / 1.3); c.fillStyle = p.hue; dot(p); c.globalAlpha = 1; } },
    star: { born: () => ({ x: 60 + R() * 200, y: 8 + R() * 30, life: .8 }), step: (p, t) => { p.x += 210 * t; p.y += 70 * t; }, draw: p => { const g = c.createLinearGradient(p.x - 46, p.y - 15, p.x, p.y); g.addColorStop(0, '#fff0'); g.addColorStop(1, `rgba(255,255,255,${p.life})`); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x - 46, p.y - 15); c.lineTo(p.x, p.y); c.stroke(); } },
    note: { born: (x, y) => ({ x, y, vx: R() * 40 - 20, vy: -34 - R() * 20, a: R() * 7, life: 1.6 }), step: (p, t) => { p.a += 4 * t; p.x += (p.vx + Math.sin(p.a) * 16) * t; p.y += p.vy * t; }, draw: p => { c.fillStyle = `rgba(255,240,170,${Math.min(1, p.life)})`; c.font = '800 20px serif'; c.fillText('♪', p.x, p.y); } },
  };
  const add = (kind, ...a) => bits.length < 500 && bits.push({ kind, ...KINDS[kind].born(...a) });
  function frame(now) {
    if (!canvas.isConnected || document.hidden) { running = false; return; }
    const t = Math.min(.05, (now - last) / 1000); last = now;
    if (canvas.width !== Math.round(canvas.clientWidth * scale)) size();
    c.setTransform(canvas.width / 400, 0, 0, canvas.width / 400, 0, 0); c.clearRect(0, 0, 400, 360);
    air?.(t);
    for (const p of bits) { p.life -= t; KINDS[p.kind].step(p, t); if (p.life > 0) KINDS[p.kind].draw(p); }
    bits = bits.filter(p => p.life > 0); requestAnimationFrame(frame);
  }
  const size = () => { scale = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(canvas.clientWidth * scale); canvas.height = Math.round(canvas.clientHeight * scale); };
  const wake = () => { if (calm || running || !canvas) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', wake);

  let bubbleTimer;
  return {
    calm, scene: 0,
    attach(el) { canvas = el; c = el.getContext('2d'); wake(); },
    // Something that keeps drifting through the scene: a kind and how many a second
    ambient(...list) { bits = []; air = t => { for (const [kind, rate, ...a] of list) if (R() < rate * t) add(kind, ...(typeof a[0] === 'function' ? a[0]() : a)); }; },
    burst(kind, n, ...a) { if (!calm && canvas) for (let i = 0; i < n; i++) add(kind, ...a); },
    firework(x, y, color) { if (!calm) for (let i = 0; i < 40; i++) add('rocket', x, y, { a: i / 40 * 6.283, v: 60 + (i % 3) * 34, c: i % 4 ? color : '#fff' }); },
    // A speech bubble pointing down at x, y
    bubble(x, y, text, ms = 2200) {
      const g = document.getElementById('bubble'); clearTimeout(bubbleTimer);
      const words = text.split(' '), lines = ['']; for (const w of words) (lines.at(-1) + w).length > 21 ? lines.push(w) : lines[lines.length - 1] += (lines.at(-1) ? ' ' : '') + w;
      const w = Math.max(...lines.map(l => l.length)) * 7.4 + 24, h = lines.length * 17 + 14, X = Math.max(6, Math.min(394 - w, x - w / 2)), Y = Math.max(5, y - h - 12), tip = Math.max(X + 16, Math.min(X + w - 16, x));
      g.replaceChildren(); const make = (n, o) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in o) e.setAttribute(k, o[k]); g.append(e); return e; };
      make('path', { d: `M${X + 12} ${Y}H${X + w - 12}q12 0 12 12V${Y + h - 12}q0 12-12 12H${tip + 8}L${tip} ${Y + h + 11}L${tip - 8} ${Y + h}H${X + 12}q-12 0-12-12V${Y + 12}q0-12 12-12z`, fill: '#fff', stroke: '#2a1142', 'stroke-width': 2.5 });
      lines.forEach((l, i) => { make('text', { x: X + w / 2, y: Y + 21 + i * 17, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: '#2a1142' }).textContent = l; });
      g.style.transformOrigin = `${tip}px ${Y + h}px`; g.classList.remove('pop'); g.getBoundingClientRect(); g.classList.add('pop'); bubbleTimer = setTimeout(() => g.classList.remove('pop'), ms);
    },
    hush() { this.scene++; clearTimeout(bubbleTimer); document.getElementById('bubble')?.classList.remove('pop'); },
    // Play a named CSS animation once
    once(el, name, ms = 500) { if (calm || !el) return; el.style.animation = 'none'; el.getBoundingClientRect(); el.style.animation = `${name} ${ms}ms`; el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true }); },
  };
})();
// Like setTimeout, but forgotten when the round changes, so a late cheer never lands in the next one
const later = (fn, ms) => { const scene = FX.scene; return setTimeout(() => { if (scene === FX.scene) fn(); }, ms); };
