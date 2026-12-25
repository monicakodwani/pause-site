// People, food and buildings. All drawn for this project.
const ART = (() => {
  const K = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const F = (d, c, m = '') => `<path d="${d}" fill="${c}" ${K} ${m}/>`, L = (d, c = INK, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const R = (x, y, w, hh, c, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="${c}" ${K}/>`, O = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${K}/>`;
  const P = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const T = (x, y, s, size, c = INK, f = 'Grandstander', more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-family="${f}" font-weight="800" text-anchor="middle" fill="${c}" ${more}>${s}</text>`;

  // ---- people: a bust in a 200 x 200 box
  const look = {
    serveur: { skin: '#eeb58a', shade: '#d8935f', hair: '#3a2330', top: '#fff', stache: 1, bow: '#e8304f' },
    marchande: { skin: '#a5663f', shade: '#87502e', hair: '#241420', top: '#ffcf33', scarf: '#ff4f79' },
    colette: { skin: '#f6cba6', shade: '#dfa57b', hair: '#e9e4f5', top: '#7b4fe0', glasses: 1, bun: 1 },
    facteur: { skin: '#c98a5a', shade: '#aa6d40', hair: '#5a2f1c', top: '#2f5fe0', hat: '#ffcf33' },
    bravo: { skin: '#a5663f', shade: '#87502e', hair: '#2a1630', top: '#e8304f', bun: 1 },
    voisin: { skin: '#f2c19a', shade: '#d99d70', hair: '#c4552b', top: '#22b07d' },
  };
  const person = (id, mood = 'warm') => {
    const p = look[id];
    const brow = { cold: 'M66 74l24 9M134 74l-24 9', shock: 'M66 60q12-9 22-2M134 60q-12-9-22-2', busy: 'M66 76h22M134 76h-22' }[mood] || 'M66 74q12-8 22-2M134 74q-12-8-22-2';
    const mouth = { cold: F('M84 130q16-9 32 0', 'none'), shock: F('M90 128a10 12 0 1 0 20 0a10 12 0 1 0-20 0', INK), laugh: F('M74 118h52q-4 26-26 26t-26-26z', INK) + P('M84 134q16-8 32 0q-6 8-16 8t-16-8z', '#ff6f91'), happy: F('M80 122h40q-4 17-20 17t-20-17z', '#fff'), busy: L('M88 128h24') }[mood] || L('M82 124q18 15 36 0');
    const eyes = mood === 'laugh' ? L('M70 94q8-10 17 0M113 94q8-10 17 0') : [78, 122].map(x => `<g class="eye"><ellipse cx="${x}" cy="93" rx="11" ry="${mood === 'shock' ? 15 : mood === 'cold' ? 9 : 12}" fill="#fff" stroke="${INK}" stroke-width="3"/><g class="pupil"><circle cx="${x}" cy="93" r="5.5" fill="${INK}"/></g></g>`).join('');
    return (p.bun ? O(100, 26, 20, p.hair) : '') + F('M30 204c2-40 28-52 70-52s68 12 70 52z', p.top) + P('M140 160c18 8 27 20 28 42h-26z', 'rgba(27,21,51,.16)')
      + F('M82 138v22q18 14 36 0v-22z', p.shade) + (p.scarf ? F('M46 92C40 22 160 22 154 92C168 60 150 14 100 14S32 60 46 92z', p.scarf) : '')
      + F('M100 38C134 38 148 60 148 92C148 128 128 148 100 148S52 128 52 92C52 60 66 38 100 38z', p.skin) + P('M146 92C146 126 128 146 100 146C124 138 134 120 136 84z', p.shade)
      + (p.scarf ? F('M50 74C54 40 146 40 150 74C130 56 70 56 50 74z', p.scarf) : p.hat ? F('M48 66C48 22 152 22 152 66z', '#2f5fe0') + F('M42 66h116l10 10H56z', p.hat) : F('M50 86C38 20 162 20 150 86C142 60 124 54 100 56S58 60 50 86z', p.hair))
      + eyes + L(brow, INK, 5) + (p.glasses ? L('M64 93a15 15 0 1 0 30 0a15 15 0 1 0-30 0M106 93a15 15 0 1 0 30 0a15 15 0 1 0-30 0M94 91h12', '#e8304f') : '') + F('M100 96q-11 17 2 18', p.shade)
      + mouth + (p.stache ? F('M100 116c-10-8-28-6-34 8c12 4 26 2 34-4c8 6 22 8 34 4c-6-14-24-16-34-8z', p.hair) : '') + (p.bow ? F('M100 166l-22-11v24zM100 166l22-11v24z', p.bow) + O(100, 167, 6, p.bow) : '');
  };
  // ---- the parrot, in a 200 x 220 box
  const parrot = (mood = 'liar') => F('M88 168L70 218L96 200L108 220L116 168z', '#2f6fe8') + F('M54 100C44 40 80 14 112 18C152 22 164 70 156 116C150 158 124 178 96 174C70 170 58 140 54 100z', '#ff3f56') + F('M150 88C172 128 156 170 118 172C116 134 126 102 150 88z', '#ffcf33') + F('M154 116C164 142 152 166 122 172C124 150 134 128 154 116z', '#2f6fe8')
    + F('M62 62C56 34 90 24 104 46C110 74 98 92 76 90C66 86 64 76 62 62z', '#fff') + `<g class="eye"><circle cx="86" cy="58" r="13" fill="#fff" stroke="${INK}" stroke-width="3"/><g class="pupil"><circle cx="86" cy="58" r="${mood === 'shock' ? 3.5 : 6}" fill="${INK}"/></g></g>`
    + (mood === 'liar' ? F('M72 54a14 14 0 0 1 28 0z', '#ff3f56') : '') + F('M60 66C34 60 26 82 38 106C42 94 50 90 64 90z', '#3a3354') + (mood === 'liar' ? '' : F('M42 98C44 112 58 112 62 92z', '#3a3354')) + F('M98 20C96 2 112-4 116 8C124 0 136 8 126 24z', '#ff3f56') + L('M88 174v14M112 174v14', '#e08a1e', 6);
  // ---- food and other market things, 100 x 100 each
  const thing = {
    fromage: F('M8 66L78 22Q92 40 92 60V82H8z', '#ffcf33') + F('M8 66L92 58V82H8z', '#ffb31f') + [[30, 74, 5], [62, 71, 7], [66, 44, 6]].map(([x, y, r]) => O(x, y, r, '#e8951a')).join(''),
    baguette: `<g transform="rotate(-34 50 50)">${F('M4 50C4 36 20 34 50 34S96 36 96 50S80 66 50 66S4 64 4 50z', '#e8993f')}${P('M10 56C30 64 70 64 92 54C90 62 76 64 50 64S14 62 10 56z', '#c8742a')}${L('M24 40l10 16M42 38l10 18M60 38l10 17', '#ffe0a8', 5)}</g>`,
    couteau: `<g transform="rotate(38 50 50)">${F('M42 4C64 18 64 44 58 58H42z', '#dff0fa')}${L('M49 18v32', '#9fb8cc', 3)}${R(39, 58, 22, 36, '#e8304f', 7)}${L('M50 68v1M50 82v1', '#fff', 5)}</g>`,
    bagage: L('M36 28V14h28v14', INK, 6) + R(10, 28, 80, 56, '#7b4fe0', 9) + L('M28 30v52M72 30v52', '#ffcf33', 6) + R(42, 48, 16, 12, '#ffcf33', 3) + L('M24 86v5M76 86v5', INK, 6),
    chaussette: F('M34 6h30v44q0 8 10 14l12 8q8 12-6 18q-14 4-26-4L38 74q-6-5-4-16z', '#ff7fae') + F('M32 4h34v15H32z', '#fff') + L('M35 32h28M35 45h28', '#fff', 5) + L('M38 72q12-2 16-14', '#d6266f'),
    nuage: F('M22 76C2 76 2 50 20 48C18 26 46 18 54 36C66 26 82 36 78 50C98 52 96 76 78 76z', '#fff') + P('M22 74C40 78 70 78 80 74C92 70 92 60 84 55C82 68 50 72 14 64C14 70 18 74 22 74z', '#cfe6f7'),
    colline: F('M2 88Q26 34 54 88z', '#25a35a') + F('M26 88Q62 14 98 88z', '#4fd694') + O(24, 24, 11, '#ffcf33') + L('M62 51V36') + O(62, 30, 9, '#178a60'),
    poireau: F('M44 58L20 8L40 18L48 4L56 18L80 10L58 58z', '#25a35a') + F('M42 54h18l-2 32q-7 7-14 0z', '#f4ffe0') + L('M46 90l-4 7M51 92v6M56 90l4 7', INK, 3) + L('M48 48l-8-26M53 48V20', '#7fdc8e', 3),
    clementine: O(50, 56, 34, '#ff8b1f') + P('M82 56a32 32 0 0 1-50 26c26 2 42-10 46-38z', '#e36a0c') + F('M50 24C54 8 72 6 80 12C74 26 62 30 50 24z', '#25a35a') + [[36, 50], [46, 66], [58, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#c85a08"/>`).join(''),
    courgette: `<g transform="rotate(-28 50 50)">${F('M8 50C8 34 30 36 52 38S88 40 90 50S74 64 52 64S8 66 8 50z', '#2fa84f')}${L('M20 48C40 44 60 48 78 48M22 56C40 54 56 58 74 55', '#a5e36b', 3)}${R(87, 43, 11, 14, '#a5e36b')}</g>`,
    potage: F('M10 46h80C90 76 74 88 50 88S10 76 10 46z', '#3fa9f5') + `<ellipse cx="50" cy="46" rx="40" ry="11" fill="#ff8b3d" ${K}/>` + L('M38 26q-7-8 0-16M54 28q-7-9 0-18M70 26q-7-8 0-16', '#fff', 5),
    farine: F('M22 30Q50 22 78 30L84 88Q50 96 16 88z', '#fff') + F('M22 30L18 14L32 20L42 11L52 20L64 11L72 19L82 14L78 30Q50 22 22 30z', '#e6dcf5') + L('M50 80V46M50 60q-12-2-13-12M50 60q12-2 13-12M50 72q-12-2-13-12M50 72q12-2 13-12', '#e0a020', 4),
    gateau: F('M10 52Q50 40 90 52V84Q50 96 10 84z', '#ffe3bd') + F('M10 52Q50 38 90 52V62q-9 10-14 1q-8 12-15 1q-9 12-18 0q-9 10-16-2q-10 8-17 0z', '#ff6f9f') + O(50, 34, 9, '#e8304f') + L('M52 25q4-12 14-12', '#25a35a'),
    trottinette: O(20, 82, 10, '#fff') + O(82, 82, 10, '#fff') + L('M24 72H68L58 16H44M58 16h14', '#e8304f', 7),
    chapeau: F('M26 60C26 22 38 16 50 24C62 16 74 22 74 60z', '#7b4fe0') + F('M26 50h48v12H26z', '#ffcf33') + F('M4 62Q50 50 96 62Q50 84 4 62z', '#7b4fe0'),
    piscine: F('M6 40L94 40V86H6z', '#3cc6ea') + L('M14 58q9-9 18 0t18 0t18 0t18 0M14 74q9-9 18 0t18 0t18 0t18 0', '#fff') + L('M60 52V18q0-8 8-8M78 52V18q0-8 8-8M60 28h18M60 40h18'),
    garage: F('M6 40L50 10L94 40V90H6z', '#ffcf33') + R(20, 46, 60, 44, '#fff') + F('M28 78q2-16 10-16h24q8 0 10 16v8H28z', '#e8304f') + O(36, 78, 4, '#ffe88a') + O(64, 78, 4, '#ffe88a') + L('M22 54h56'),
    saumon: F('M10 50C26 26 58 26 74 46L94 30V72L74 56C58 76 26 74 10 50z', '#ff8f7a') + L('M40 38q8 12 0 26M54 38q8 12 0 26', '#ffd3c4') + O(26, 47, 3, INK),
  };
  // ---- small mnemonic pictures, 200 x 150 each
  const c = m => ({ ...state.cat, size: 'petit', mood: m }), kitty = (x, y, k, m = 'calm') => `<g transform="translate(${x} ${y}) scale(${k})">${CAT.sit(c(m))}</g>`;
  const hook = {
    sur: () => P('M0 0h200v150H0z', '#8fe0f5') + F('M-4 92q17-12 34 0t34 0t34 0t34 0t34 0t38 0V154H-4z', '#2f8fe8') + F('M52 88h96v12H52z', '#ffcf33') + kitty(100, 90, .46, 'happy') + T(100, 134, 'SURface', 24, '#fff'),
    sous: () => P('M0 0h200v150H0z', '#1f63c9') + L('M0 16q17-10 34 0t34 0t34 0t34 0t34 0t34 0', '#8fe0f5', 5) + F('M96 52V26h20', 'none') + F('M80 58V46h40v12z', '#ffb31f') + F('M22 84C22 58 60 56 100 56S178 58 178 84S140 110 100 110S22 110 22 84z', '#ffcf33') + O(62, 84, 15, '#bff0ff') + O(138, 84, 11, '#bff0ff') + `<svg x="48" y="69" width="28" height="28" viewBox="-54 -84 108 90">${CAT.head(c('shock'))}</svg>` + T(100, 138, 'SOUS-marin', 24, '#fff'),
    dans: () => P('M0 0h200v150H0z', '#ffb3d1') + F('M54 72L40 22H160L146 72z', '#7b4fe0') + kitty(100, 100, .5, 'happy') + F('M72 74q28 12 56 0l10 22q-38 14-76 0z', '#fff') + F('M46 90H154V126H46z', '#a679ff') + T(100, 146, 'DANcer', 20),
    devant: () => P('M0 0h200v150H0z', '#ffe066') + F('M112 116V40H186V116z', '#ff7f6e') + R(136, 54, 22, 22, '#bff0ff') + F('M22 118V74Q24 58 40 58H64L76 34H130V118z', '#22b07d') + F('M42 62L52 62H68L78 42H94V74H40z', '#bff0ff') + O(50, 118, 13, '#fff') + O(108, 118, 13, '#fff') + T(100, 98, 'VAN', 22, '#fff') + T(100, 146, 'de-VAN-t', 19),
    derriere: () => P('M0 0h200v150H0z', '#9be8b0') + `<g transform="translate(100 118) scale(.72)">${(() => { const k = COATS[state.cat.coat]; return `<path d="M-36-96l-3-26 22 14M36-96l3-26-22 14" fill="${k.a}" ${K}/><ellipse cx="0" cy="-84" rx="42" ry="30" fill="${k.a}" ${K}/><path d="M-52 0C-66-56-36-84 0-84S66-56 52 0z" fill="${k.a}" ${K}/><path d="M0-22C52-30 60-92 30-120" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0-22C52-30 60-92 30-120" fill="none" stroke="${k.b}" stroke-width="12" stroke-linecap="round"/>`; })()}</g>` + T(100, 142, 'derrière', 22),
    entre: () => P('M0 0h200v150H0z', '#ff9a86') + F('M52 78C46 34 104 18 140 34C168 48 160 100 126 112C92 124 56 112 52 78z', '#e8304f') + F('M72 78C68 48 108 40 130 50C146 60 142 90 122 98C98 104 76 98 72 78z', '#ff8f9c') + F('M20 26q14-10 22 4q12 30 12 80q-2 14-14 10q-12-4-8-14q0-40-12-62q-8-8 0-18z', '#fff') + F('M180 26q-12-8-18 4q8 40 0 78q0 14 12 10q12-4 8-14q8-40 4-62q4-8-6-16z', '#fff') + T(104, 142, 'ENTREcôte', 23),
    acote: () => P('M0 0h200v150H0z', '#c7b3ff') + F('M20 66H86V118H20z', '#e8993f') + F('M20 66l-10-16M86 66l12-16', 'none') + L('M53 66v52', '#c8742a') + kitty(142, 118, .62) + L('M92 126v10h10M136 136h12v-10', INK, 3) + T(100, 146, 'côté = side', 18),
    nepas: () => P('M0 0h200v150H0z', '#ffcf33') + bread(100, 38, 'ne') + F('M34 62q12 12 24 0t24 0t24 0t24 0t24 0t14 0v8H34z', '#4cc764') + R(38, 70, 124, 22, '#ff5a5a', 9) + T(100, 87, 'verbe', 18, '#fff') + bread(100, 116, 'pas'),
    etre: () => P('M0 0h200v150H0z', '#7b4fe0') + F('M44 62L100 16L156 62V126H44z', '#ffe3bd') + F('M32 66L100 12L168 66', 'none') + L('M44 94h112') + F('M88 126V100h22v26z', '#ff5a5a') + L('M126 124l22-28M126 114v10h10', '#e8304f', 5) + kitty(74, 92, .24, 'happy') + L('M12 114h22M26 106l9 8-9 8M168 114h22M182 106l9 8-9 8', '#ffcf33', 5) + T(100, 146, 'est', 20, '#ffcf33'),
    ette: () => P('M0 0h200v150H0z', '#3cc6ea') + F('M100 118C60 92 40 74 40 50C40 24 78 18 100 44C122 18 160 24 160 50C160 74 140 92 100 118z', '#ff4f79') + `<g transform="translate(58 26) scale(.86)">${thing.baguette}</g>` + T(100, 143, 'la + ette', 23),
    petite: () => P('M0 0h200v150H0z', '#3a3490') + F('M80 86v-24M80 74h56v14H80zM136 88v8M80 88v8', '#ff7fae') + F('M84 74q2-14 14-12q8 2 6 12z', '#fff') + T(48, 72, 'peti', 32, '#fff') + T(112, 70, 't', 34, '#8f86c8', 'Grandstander', 'transform="rotate(82 112 62)"') + T(142, 46, 'z', 16, '#8f86c8') + T(156, 32, 'z', 22, '#8f86c8') + T(68, 126, 'peti', 32, '#fff') + T(114, 126, 'te', 38, '#ffcf33') + kitty(172, 142, .3, 'happy'),
    voudrais: () => P('M0 0h200v150H0z', '#ff8b3d') + F('M40 70H132C132 106 118 118 86 118S40 106 40 70z', '#fff') + F('M130 80q26-4 22 14q-4 14-26 10', 'none') + `<ellipse cx="86" cy="70" rx="46" ry="10" fill="#6b3a22" ${K}/>` + L('M66 48q-8-10 0-20M86 50q-8-12 0-24M106 48q-8-10 0-20', '#fff', 5) + T(100, 143, 'VOUD ≈ would', 21),
  };
  function bread(x, y, s) { return `<g transform="translate(${x} ${y})">${F('M-66 14C-80-2-70-22-50-20Q0-28 50-20C70-22 80-2 66 14z', '#f0b469')}${P('M-60 8C-68-4-60-14-46-13Q0-19 46-13C60-14 68-4 60 8z', '#ffe3b3')}${T(0, 5, s, 21)}</g>`; }
  return { K, F, L, R, O, P, T, person, parrot, thing, hook: id => `<svg viewBox="0 0 200 150" role="img" aria-label="Memory picture">${hook[id]()}</svg>`, hookRaw: id => hook[id](), bread };
})();
