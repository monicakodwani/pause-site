// The cat. Feet sit at 0,0 and it stands about 165 units tall. Its look comes from the poster.
const INK = '#1b1533';
const COATS = {
  roux: { a: '#f5873a', b: '#d9641f', c: '#ffe3bd', stripe: '#c8541a' }, noir: { a: '#3d3654', b: '#2a2440', c: '#5a5177', stripe: '#2a2440' },
  gris: { a: '#9aa3bb', b: '#7a83a0', c: '#e4e8f3', stripe: '#68718f' }, blanc: { a: '#fffaf0', b: '#e3dcee', c: '#ffffff', stripe: '#e3dcee' },
};
const CAT = {
  eyes(mood) {
    const line = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    if (mood === 'happy') return line('M-29-34q9-11 18 0M11-34q9-11 18 0');
    if (mood === 'sleep') return line('M-29-33q9 8 18 0M11-33q9 8 18 0');
    const big = mood === 'shock' ? 1.22 : 1;
    const eye = x => `<g class="eye"><ellipse cx="${x}" cy="-34" rx="${12.5 * big}" ry="${14 * big}" fill="#b7f075" stroke="${INK}" stroke-width="3"/><g class="pupil"><ellipse cx="${x}" cy="-34" rx="${mood === 'shock' ? 3.5 : 6}" ry="9.5" fill="${INK}"/><circle cx="${x + 2.4}" cy="-38" r="2.4" fill="#fff"/></g></g>`;
    const lid = mood === 'smug' ? [-20, 20].map(x => `<path d="M${x - 15} -34a15 16 0 0 1 30 0z" fill="var(--b)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('') : '';
    const brow = mood === 'sad' ? line('M-33-50l16-6M33-50l-16-6') : '';
    return eye(-20) + eye(20) + lid + brow;
  },
  head(o) {
    const c = COATS[o.coat], s = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const mouth = { shock: 'M-5-6a5 6 0 1 0 10 0a5 6 0 1 0-10 0', sad: 'M-9-3q9-8 18 0', smug: 'M-12-9q7 7 12 1q8 10 20-4', happy: 'M-13-11q6 9 13 1q7 8 13-1' }[o.mood] || 'M-9-10q5 6 9 0q4 6 9 0';
    return `<g style="--b:${c.b}"><path d="M-44-32C-50-62-44-80-37-80C-30-80-20-68-14-62zM44-32C50-62 44-80 37-80C30-80 20-68 14-62z" fill="${c.a}" ${s}/><path d="M-39-48q-2-16 2-21q8 6 12 10zM39-48q2-16-2-21q-8 6-12 10z" fill="#ff9db5"/>
      <path d="M0-68C32-68 50-50 50-31C50-8 28 3 0 3S-50-8-50-31C-50-50-32-68 0-68z" fill="${c.a}" ${s}/><path d="M48-26C46-6 26 1 0 1c26-6 38-14 48-27z" fill="${c.b}"/>
      ${o.coat === 'roux' || o.coat === 'gris' ? `<path d="M0-66v14M-13-65l3 11M13-65l-3 11M-48-25l10 2M48-25l-10 2" stroke="${c.stripe}" stroke-width="6" stroke-linecap="round"/>` : ''}
      <path d="M0-20c13-2 22 6 20 13S8 1 0-2s-18 2-20-5 7-15 20-13z" fill="${c.c}"/>${CAT.eyes(o.mood)}
      <path d="M-6-20h12l-6 7z" fill="#ff6f91" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="${mouth}" fill="${o.mood === 'shock' ? INK : 'none'}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M-34-15l-24-5M-34-9l-23 5M34-15l24-5M34-9l23 5" stroke="${o.coat === 'noir' ? '#cfc6ee' : INK}" stroke-width="2" stroke-linecap="round"/></g>`;
  },
  sit(o) {
    const c = COATS[o.coat], w = o.size === 'grand' ? 1.36 : 1, x = n => (n * w).toFixed(1), s = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const tail = `M${x(26)}-12C${x(82)} 6 ${x(98)}-44 ${x(74)}-66`;
    return `<g class="cat"><path class="tail" d="${tail}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path class="tail" d="${tail}" fill="none" stroke="${c.a}" stroke-width="14" stroke-linecap="round"/>
      <path d="M${x(-44)}-2C${x(-60)}-52 ${x(-34)}-104 0-104S${x(60)}-52 ${x(44)}-2z" fill="${c.a}" ${s}/><path d="M${x(42)}-4C${x(54)}-44 ${x(40)}-80 ${x(20)}-94C${x(32)}-50 ${x(24)}-20 0-4z" fill="${c.b}"/>
      <path d="M0-92c${x(17)} 0 ${x(24)} 26 ${x(20)} 50s${x(-40)} 24 ${x(-40)} 0S${x(-17)}-92 0-92z" fill="${c.c}"/>
      ${o.coat === 'roux' || o.coat === 'gris' ? `<path d="M${x(-48)}-42l${x(14)} 3M${x(-50)}-28l${x(14)} 1M${x(48)}-42l${x(-14)} 3M${x(50)}-28l${x(-14)} 1" stroke="${c.stripe}" stroke-width="6" stroke-linecap="round"/>` : ''}
      <ellipse cx="${x(-19)}" cy="-6" rx="17" ry="9" fill="${c.a}" ${s}/><ellipse cx="${x(19)}" cy="-6" rx="17" ry="9" fill="${c.a}" ${s}/><g transform="translate(0 -86)">${CAT.head(o)}</g></g>`;
  },
  svg(o, box = '-110 -178 220 186', cls = '') { return `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${CAT.sit(o)}</svg>`; },
};
// Eyes follow the pointer
let eyesDue = false;
addEventListener('pointermove', e => {
  if (eyesDue || still()) return; eyesDue = true;
  requestAnimationFrame(() => { eyesDue = false; $$(document, '.eye').slice(0, 40).forEach(g => { const r = g.getBoundingClientRect(); if (!r.width) return; const x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 60); const p = $(g, '.pupil'); if (p) p.setAttribute('transform', `translate(${(x / d * 5 * k).toFixed(1)} ${(y / d * 4 * k).toFixed(1)})`); }); });
}, { passive: true });
