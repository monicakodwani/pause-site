// Le petit théâtre, drawn: paper puppets on sticks, what they hold, the painted sets, and everything that can go wrong.
// The stage is 760 wide and 500 tall. A puppet's feet are at 0,0. Movement is in theatre.css, by class name.
const PUPPET = (() => {
  const { K, F, L, R, O, P, T } = ART, at = (x, y, body, more = '') => `<g transform="translate(${x} ${y})${more}">${body}</g>`, cls = (c, body) => `<g class="${c}">${body}</g>`;
  // leg and body are heights, w is half the width of the shoulders
  const LOOK = {
    moi: { skin: '#8f5a3a', shade: '#74452a', leg: 66, body: 74, w: 28, top: '#19b5a5', low: '#0f7f78', shoe: '#ffcf33', hair: 'puff', ink: '#2a1630' },
    toi: { skin: '#f2c19a', shade: '#d99d70', leg: 44, body: 74, w: 40, top: '#ff8b3d', low: '#2747c7', shoe: '#1b1533', hair: 'beard', ink: '#a4482a', stripes: '#fff3d6' },
    elle: { skin: '#f6cba6', shade: '#dfa57b', leg: 70, body: 78, w: 25, top: '#b04be0', low: '#b04be0', shoe: '#e02f4b', hair: 'bob', ink: '#dcd7ee', skirt: 1 },
    lui: { skin: '#e3aa7c', shade: '#c78857', leg: 84, body: 78, w: 25, top: '#3fae5a', low: '#22663a', shoe: '#7a1040', hair: 'part', ink: '#2a1630', stache: 1, bow: '#ffcf33' },
    boulanger: { skin: '#c98a5a', shade: '#aa6d40', leg: 56, body: 78, w: 38, top: '#fff', low: '#7a86a8', shoe: '#1b1533', hair: 'toque', ink: '#2a1630', stache: 1, apron: '#ffe3bd' },
    agente: { skin: '#a5663f', shade: '#87502e', leg: 60, body: 76, w: 29, top: '#2747c7', low: '#1b2f86', shoe: '#1b1533', hair: 'cap', ink: '#241420', bow: '#e8304f' },
    receptionniste: { skin: '#f2c19a', shade: '#d99d70', leg: 70, body: 78, w: 26, top: '#7a1040', low: '#2a1630', shoe: '#1b1533', hair: 'bun', ink: '#c4552b', bow: '#ffcf33', glasses: 1 },
    docteure: { skin: '#8f5a3a', shade: '#74452a', leg: 64, body: 78, w: 28, top: '#fff', low: '#3cc6ea', shoe: '#fff', hair: 'wave', ink: '#2a1630', glasses: 1, scope: 1 },
  };
  LOOK.odette = LOOK.elle; LOOK.hector = LOOK.lui;
  const HAIR = {
    puff: p => [O(0, -48, 26, p.ink) + O(-24, -36, 17, p.ink) + O(24, -36, 17, p.ink), F('M-32-6C-36-40 36-40 32-6C20-24-20-24-32-6z', p.ink) + F('M-34-22q34-16 68 0l-2 9q-32-14-64 0z', '#ffcf33')],
    beard: p => ['', F('M-33 2C-36 44 36 44 33 2C24 14 12 12 0 12S-24 14-33 2z', p.ink) + F('M-32-14C-30-40 30-40 32-14C16-24-16-24-32-14z', p.ink)],
    bob: p => [F('M-40 22C-48-48 48-48 40 22z', p.ink), F('M-34 0C-40-46 40-46 34 0C28-20 8-26-8-26C-10-14-24-6-34 0z', p.ink)],
    part: p => ['', F('M-32-4C-40-44 34-48 33-6C24-14 20-24 16-28C0-16-20-18-26-20C-28-14-30-10-32-4z', p.ink)],
    toque: p => ['', F('M-30-20h60v-16h-60z', '#fff') + F('M-32-34C-56-48-38-76-20-66C-14-84 16-84 20-66C40-76 54-46 32-34z', '#fff')],
    cap: p => [F('M-34 14C-42-38 42-38 34 14z', p.ink), F('M-34-16C-34-48 34-48 34-16z', '#2747c7') + F('M-34-20h68v8h-68z', '#e8304f') + F('M-30-12h70q-8 9-26 8h-38z', INK)],
    bun: p => [O(0, -46, 16, p.ink), F('M-32-4C-38-44 38-44 32-4C22-22-22-22-32-4z', p.ink)],
    wave: p => [F('M-36 26C-54-10-34-46 0-44S54-10 36 26z', p.ink), F('M-32-4C-34-42 34-42 32-4C24-14 10-24-4-24C-12-16-24-8-32-4z', p.ink)],
  };
  const FACE = {
    calm: L('M-9 14q9 8 18 0'), happy: F('M-13 11h26q-3 14-13 14t-13-14z', '#fff'), sad: L('M-9 19q9-9 18 0'), shock: F('M-7 17a7 9 0 1 0 14 0a7 9 0 1 0-14 0', INK), talk: cls('mouth', F('M-9 11h18q-2 13-9 13t-9-13z', INK)), sleep: cls('mouth', F('M-5 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0', INK)), full: F('M-6 15q6 5 12 0', 'none') + `<circle cx="-19" cy="12" r="8" fill="#ff9d86"/><circle cx="19" cy="12" r="8" fill="#ff9d86"/>`,
  };
  const eyes = m => m === 'sleep' ? L('M-19-2q7 6 13 0M6-2q7 6 13 0') : m === 'cool' ? F('M-28-10h56q0 17-13 17t-15-13q-2 13-15 13t-13-17z', INK) + L('M-18-5l6 6', '#fff', 3) : [-12, 12].map(x => `<g class="eye"><ellipse cx="${x}" cy="-3" rx="${m === 'shock' ? 10 : 8.5}" ry="${m === 'shock' ? 12 : 9.5}" fill="#fff" stroke="${INK}" stroke-width="3"/><g class="pupil"><circle cx="${x}" cy="-3" r="${m === 'shock' ? 3 : 4.4}" fill="${INK}"/></g></g>`).join('') + (m === 'sad' ? L('M-22-14l12-6M22-14l-12-6') : m === 'shock' ? L('M-20-22q7-6 13-2M20-22q-7-6-13-2') : '');
  const head = (p, m) => { const [back, front] = HAIR[p.hair](p); return back + F('M0-34C24-34 34-18 34 0S22 34 0 34S-34 18-34 0S-24-34 0-34z', p.skin) + (p.hair === 'bob' ? O(-35, 16, 5, '#ffcf33') + O(35, 16, 5, '#ffcf33') : '') + front + eyes(m) + (p.glasses && m !== 'cool' ? L('M-24-3a12 12 0 1 0 24 0a12 12 0 1 0-24 0M0-3a12 12 0 1 0 24 0a12 12 0 1 0-24 0', '#e02f4b', 3.5) : '') + F('M0 2q-6 9 2 9', 'none') + (p.stache ? F('M0 12c-6-5-16-3-20 5c8 3 15 1 20-3c5 4 12 6 20 3c-4-8-14-10-20-5z', p.ink) + (m === 'talk' || m === 'shock' || m === 'happy' ? at(0, 6, FACE[m], ' scale(.8)') : '') : FACE[{ cool: 'happy' }[m] || m] || FACE.calm); };
  // pose: arms are angles (0 hangs down, 90 points out, 180 points up), mood is a face, cls moves it
  const draw = (id, pose = {}) => {
    const p = { ...LOOK[id], ...pose.look }, hip = -p.leg, sh = hip - p.body, { arms: [l, r] = [14, 14], mood = 'calm', back = '', front = '', hold = '', hat = '' } = pose;
    const limb = (len, c) => L(`M0 0V${len}`, INK, 21) + L(`M0 0V${len}`, c, 13), leg = (x, c) => at(x, hip, cls(`leg ${x < 0 ? 'l' : 'r'}`, limb(p.leg - 8, p.skirt ? p.skin : p.low) + F(`M${x < 0 ? 9 : -9} ${p.leg - 13}v13h${x < 0 ? -29 : 29}q0-13 ${x < 0 ? 17 : -17}-13z`, p.shoe)));
    const arm = (x, a, held) => at(x, sh + 13, cls(`arm ${x < 0 ? 'l' : 'r'}`, limb(54, p.top) + O(0, 60, 10, p.skin) + (held ? at(0, 62, held, ` rotate(${-a})`) : '')), ` rotate(${a})`);
    const torso = p.skirt ? F(`M${-p.w + 5} ${sh}h${2 * p.w - 10}l8 34l18 56H${-p.w - 21}l18-56z`, p.top) : F(`M${-p.w} ${sh + 14}q0-14 14-14h${2 * p.w - 28}q14 0 14 14l3 ${p.body - 8}H${-p.w - 3}z`, p.top);
    const wear = (p.stripes ? [24, 44, 62].map(y => L(`M${-p.w} ${sh + y}h${2 * p.w}`, p.stripes, 7)).join('') : '') + (p.apron ? F(`M${-p.w + 12} ${sh + 26}h${2 * p.w - 24}l7 60h${-2 * p.w + 10}z`, p.apron) : '') + (p.bow ? F(`M0 ${sh + 18}l-15-8v17zM0 ${sh + 18}l15-8v17z`, p.bow) : '') + (p.scope ? L(`M-10 ${sh + 2}v18q10 14 20 0V${sh + 2}M0 ${sh + 27}v14`, '#e02f4b', 4) + O(0, sh + 45, 5, '#ffcf33') : '');
    return cls(`pup ${pose.cls || ''}`, back + leg(-12) + leg(12) + arm(-p.w + 4, l) + arm(p.w - 4, -r, pose.held) + torso + wear + hold + at(0, sh - 26, cls('noggin', head(p, mood) + hat)) + front);
  };
  const top = id => -(LOOK[id].leg + LOOK[id].body + (LOOK[id].hair === 'puff' ? 84 : 60)), belly = id => -(LOOK[id].leg + 26);

  // ---- things
  const cup = P('M0 0', '') + F('M-20-12H20C20 14 12 20 0 20S-20 14-20-12z', '#fff') + F('M20-6q15-1 12 9q-3 8-15 6', 'none') + `<ellipse cx="0" cy="-12" rx="20" ry="5" fill="#6b3a22" ${K}/>`, steam = cls('steam', L('M-8-24q-6-8 0-16M8-24q-6-8 0-16', '#fff', 4));
  const cake = at(-30, -34, ART.thing.gateau, ' scale(.6)'), croissant = F('M-22 8C-24-12-8-20 0-20S24-12 22 8C14 4 12-2 0-2S-14 4-22 8z', '#e8993f') + L('M-10-16l3 13M10-16l-3 13M0-20v17', '#b86d22', 3);
  const cloud = body => at(0, 0, F('M-46 16C-66 16-66-10-46-12C-46-36-14-44 0-28C14-44 46-34 46-12C66-10 66 16 46 16z', '#fff') + O(-14, 30, 6, '#fff') + O(-6, 43, 3.5, '#fff') + body);
  const note = (c = '#ffcf33') => F('M0 0V-34l22-6V-8', 'none') + O(-6, 0, 8, c) + O(16, -7, 8, c), notes = cls('notes', at(-60, -20, note()) + at(50, -50, note('#ff7fae')) + at(-20, -80, note('#3cc6ea')));
  const zzz = cls('zzz', T(0, 0, 'z', 26, '#fff') + T(20, -22, 'z', 34, '#fff') + T(44, -52, 'z', 44, '#fff'));

  // ---- the verbs, acted. Each gives a pose for one puppet.
  const ACT = {
    dormir: id => ({ mood: 'sleep', cls: 'do-sleep', arms: [6, 6], front: at(34, top(id) + 4, zzz), hat: F('M-33-14C-30-46 24-52 58-18C40-22 34-20 32-12z', '#3cc6ea') + O(60, -14, 8, '#fff') }),
    faim: id => ({ mood: 'sad', cls: 'do-hungry', arms: [8, 8], hold: O(-13, belly(id), 10, LOOK[id].skin) + O(13, belly(id) + 3, 10, LOOK[id].skin), front: cls('growl', L(`M-26 ${belly(id)}q-8 6 0 12M26 ${belly(id)}q8 6 0 12`, '#fff')), back: at(LOOK[id].w + 24, top(id) - 12, cls('float', cloud(at(0, 6, cake, ' scale(.9)')))) }),
    gateau: id => ({ mood: 'full', cls: 'do-eat', arms: [20, 118], held: at(0, -4, cake), front: cls('crumbs', [[-14, 0], [4, 8], [18, -4]].map(([x, y]) => `<circle cx="${x}" cy="${top(id) + 78 + y}" r="4" fill="#ff6f9f"/>`).join('')) }),
    cuisine: id => ({ mood: 'happy', cls: 'do-cook', arms: [16, 38], hat: F('M-28-22h56v-14h-56z', '#fff') + F('M-30-34C-52-48-36-72-18-62C-12-80 14-80 18-62C38-72 50-46 30-34z', '#fff'), front: at(0, 0, cls('fire', F('M-30 0q-6-22 8-30q0 12 8 14q0-18 14-26q-2 16 8 22q4-6 4-12q14 12 6 32z', '#ff8b3d') + P('M-14 0q0-14 12-22q10 10 10 22z', '#ffe066')) + F('M-38-66H38L34-28q-34 9-68 0z', '#5a62c9') + `<ellipse cx="0" cy="-66" rx="38" ry="9" fill="#ff8b3d" ${K}/>` + L('M-38-56h-12M38-56h12', INK, 7) + at(0, -46, steam)) }),
    cafe: id => ({ mood: 'shock', cls: 'do-want', arms: [152, 152], back: at(0, top(id) - 18, L('M0-300V-22', '#fff', 3) + cls('tease', cup + steam)) }),
    retard: id => ({ mood: 'shock', cls: 'do-run', arms: [50, 50], back: at(0, top(id) - 26, O(0, 0, 24, '#fff') + cls('hand', L('M0 0V-15', '#e02f4b', 5)) + L('M0 0h10', INK, 5) + F('M-17-20l-9-9M17-20l9-9', 'none')), front: cls('sweat', F(`M-46 ${top(id) + 36}q-8 12 0 15q8-3 0-15zM48 ${top(id) + 50}q-8 12 0 15q8-3 0-15z`, '#7ddcf2')) }),
    plage: id => ({ mood: 'cool', cls: 'do-beach', arms: [100, 34], back: at(-44, 0, L('M0 0L10-196', '#fff', 8) + F('M-46-176C-34-226 48-232 66-190z', '#e8304f') + F('M-16-184C-8-218 18-222 32-188z', '#fff')), front: at(38, -16, O(0, 0, 16, '#fff') + P('M0-14a14 14 0 0 1 12 7L0 0zM12 7A14 14 0 0 1-2 14L0 0zM-13 5a14 14 0 0 1 3-14L0 0z', '#3cc6ea')), hold: L(`M${-LOOK[id].w - 6} ${belly(id) + 14}q${LOOK[id].w + 6} 12 ${2 * LOOK[id].w + 12} 0`, INK, 26) + L(`M${-LOOK[id].w - 6} ${belly(id) + 14}q${LOOK[id].w + 6} 12 ${2 * LOOK[id].w + 12} 0`, '#ffcf33', 18) + P('M0 0', '') }),
    bus: id => ({ mood: 'happy', cls: 'do-bus', arms: [20, 140], front: at(0, 0, F('M-72-14V-84q0-10 10-10H58q14 0 16 16l4 64z', '#4fd694') + F('M-60-82h34v26h-34zM-16-82h34v26h-34zM28-82h28l6 26H28z', '#bff0ff') + T(-14, -30, 'BUS', 26, INK, 'Lilita One') + ['-44', '44'].map(x => at(x, -12, cls('wheel', O(0, 0, 14, INK) + O(0, 0, 5, '#fff') + L('M0-11v4', '#fff', 3)))).join('')) }),
    parler: id => ({ mood: 'talk', cls: 'do-talk', arms: [70, 70], front: at(LOOK[id].w + 34, -(LOOK[id].leg + LOOK[id].body + 74), cls('float', F('M-30-20H34q8 0 8 8V8q0 8-8 8H-12l-16 14v-14h-2q-8 0-8-8V-12q0-8 8-8z', '#fff') + T(2, 6, 'miaou', 21))) }),
    chercher: id => ({ mood: 'calm', cls: 'do-look', arms: [16, 86], held: L('M0 0V-26', '#a55a2a', 8) + O(0, -42, 19, '#bff0ff') }),
  };

  // ---- the cat, a small one for the stage
  const cat = (mood = 'calm', k = .62) => `<g transform="scale(${k})">${CAT.sit({ ...state.cat, mood })}</g>`;
  const face = mood => CAT.head({ ...state.cat, mood });

  // ---- animals and other visitors, feet at 0,0
  const visitor = {
    elephant: F('M-96 0V-70C-100-130 60-140 78-76V0H40V-34H-56V0z', '#9aa7d8') + F('M50-120C96-140 132-108 122-70C120-40 134-22 148-26q6 14-10 16C104-8 100-40 92-60C70-56 44-70 50-120z', '#9aa7d8') + F('M52-116C20-128 6-88 30-62C54-58 66-84 52-116z', '#7f8cc4') + O(92, -98, 5, '#fff') + `<circle cx="93" cy="-98" r="2.6" fill="${INK}"/>` + F('M98-66q2 18 20 14q-8-6-8-16z', '#fff') + L('M-96-76q-18 14-12 34'),
    lion: F('M-74 0V-50C-74-84 20-84 26-50V0H4V-24H-50V0z', '#ffb347') + L('M-74-56q-34-6-26-40') + O(-100, -98, 9, '#b0531c') + F('M38-122l12 12l18-4l0 18l16 8l-10 14l10 16l-18 6l-2 18l-18-6l-12 12l-12-14l-18 4l0-18l-14-8l10-14l-8-16l18-6l2-18l16 6z', '#b0531c') + O(35, -76, 25, '#ffcf6b') + [27, 45].map(x => `<circle cx="${x}" cy="-82" r="3.6" fill="${INK}"/>`).join('') + F('M31-72h10l-5 6z', INK) + L('M36-66q-6 8-12 2M36-66q6 8 12 2', INK, 3),
    girafe: F('M-60 0V-72C-60-96 24-96 26-76L52-300H82L64-60V0H44V-40H-38V0z', '#ffd35c') + F('M50-300C48-330 78-338 92-322L124-306q8 16-10 18H76z', '#ffd35c') + L('M66-326v-18M78-328v-18', INK, 5) + O(88, -314, 3.5, INK) + [[-36, -66, 11], [-6, -72, 9], [16, -50, 9], [46, -120, 9], [54, -170, 8], [62, -220, 8], [66, -262, 6], [-22, -44, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#b0641c"/>`).join('') + L('M-60-70q-16 10-12 34'),
    cheval: F('M-76 0V-66C-76-96 10-88 26-92L52-150C64-168 84-160 92-140L112-116q2 16-16 14L74-112L50-62V0H30V-36H-52V0z', '#b0643a') + F('M52-150C30-150 20-110 14-92C34-94 44-116 60-140z', INK) + F('M-76-66C-104-70-104-30-94-14C-88-34-80-40-72-44z', INK) + F('M58-152l2-18l12 14z', '#b0643a') + `<circle cx="80" cy="-138" r="4" fill="${INK}"/>` + F('M-40-90h44v34q-22 8-44 0z', '#e8304f'),
    arbre: F('M-16 10V-150H18V10z', '#a55a2a') + F('M0-300C50-310 88-270 74-232C112-210 88-150 40-160C20-138-32-138-46-162C-92-156-104-214-68-232C-80-276-44-306 0-300z', '#25a35a') + [[-34, -200], [30, -196], [2, -262], [50, -238], [-44, -246]].map(([x, y]) => O(x, y, 8, '#e8304f')).join(''),
    fusee: F('M-26-20L-52 6V-50z', '#e8304f') + F('M26-20L52 6V-50z', '#e8304f') + F('M-28-10V-110C-28-160 0-190 0-190S28-160 28-110V-10z', '#fff') + F('M-21-142C-14-172 0-190 0-190S14-172 21-142z', '#e8304f') + O(0, -100, 15, '#7ddcf2') + cls('fire', F('M-18-8q-10 30 18 50q28-20 18-50z', '#ff8b3d') + P('M-8-6q-4 18 8 28q12-10 8-28z', '#ffe066')),
    ovni: P('M-60 10L-130 190H130L60 10z', 'rgba(190,255,170,.4)') + F('M-44-14C-44-56 44-56 44-14z', '#bff0ff') + F('M-14-16C-20-46 20-46 14-16z', '#7be36b') + [-6, 6].map(x => `<ellipse cx="${x}" cy="-30" rx="4" ry="6" fill="${INK}"/>`).join('') + F('M-100 0C-90-26 90-26 100 0C80 28-80 28-100 0z', '#a679ff') + [-60, -20, 20, 60].map((x, i) => O(x, 4, 7, ['#ffcf33', '#ff7fae', '#4fd694', '#fff'][i])).join(''),
    lune: O(0, 0, 62, '#ffe88a') + [[-20, -14, 11], [22, 10, 8], [-8, 28, 6], [24, -26, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#eec24e"/>`).join('') + L('M-8 4q8 7 16 0', INK, 3),
    train: c => F('M-34-8V-38H8V-56h26v48z', c) + F('M12-50h16v14H12z', '#bff0ff') + F('M-28-38v-16h12v16z', INK) + [-22, 0, 22].map(x => O(x, -6, 8, '#fff')).join(''),
  };
  const body = (c, d) => F(d, c); // costumes hang over the puppet
  const costume = {
    baguette: () => F('M-34-8C-50-120-46-230 0-244C46-230 50-120 34-8Q0 8-34-8z', '#e8993f') + L('M-22-50l44-24M-26-96l52-26M-24-146l48-26', '#ffe0a8', 9) + face2('shock', -196),
    fromage: () => F('M-72 0V-104L76-190V0z', '#ffcf33') + [[-36, -34, 13], [34, -44, 17], [44, -118, 9], [-4, -80, 9]].map(([x, y, r]) => O(x, y, r, '#e8a51e')).join('') + face2('happy', -104, 18),
    croissant: () => F('M-90-30C-100-150-40-214 0-214S100-150 90-30C60-40 50-84 0-84S-60-40-90-30z', '#e8993f') + L('M-46-178l20 88M46-178l-20 88M-78-124l30 54M78-124l-30 54', '#b86d22', 5) + face2('happy', -152),
    hotel: () => F('M-66 0V-206H66V0z', '#ff9fc0') + F('M-76-206L0-256L76-206z', '#5a62c9') + [[-46, -90], [26, -90], [-46, -46], [26, -46]].map(([x, y]) => R(x, y, 22, 30, '#ffe066')).join('') + F('M-12 0v-36h24v36z', '#e02f4b') + R(-44, -114, 88, 20, '#fff') + T(0, -98, 'HÔTEL', 18, '#e02f4b', 'Lilita One') + face2('happy', -160),
  };
  function face2(m, y, x = 0) { return at(x, y, eyes(m) + F('M0 12c-6-5-16-3-20 5c8 3 15 1 20-3c5 4 12 6 20 3c-4-8-14-10-20-5z', '#2a1630') + at(0, 8, FACE[m], ' scale(.8)')); }

  // ---- what happens when Hector says something unusual. H is Hector, P the other person; each may change pose or costume.
  // extra is drawn in front of them, behind is drawn behind them, tint colors the light.
  const HX = 210, PX = 545, FLOOR = 430, up = (x, y, s, c = 'pop', k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${cls(c, s)}</g>`;
  const rain = thing => Array.from({ length: 16 }, (_, i) => `<g transform="translate(${40 + (i * 173) % 680} ${FLOOR + 14 - (i * 37) % 60})"><g class="drop" style="animation-delay:${(i * 97) % 700}ms">${thing}</g></g>`).join('');
  const GAG = {
    fromage: { H: { costume: 'fromage' }, P: { mood: 'happy', arms: [60, 60] } },
    jumelle: { H: { as: 'odette', arms: [20, 150], mood: 'happy' }, P: { mood: 'shock', arms: [90, 90] } },
    arbre: { behind: up(HX, FLOOR, visitor.arbre, 'grow'), H: { y: -128, arms: [120, 120], mood: 'happy' } },
    lion: { extra: up(385, FLOOR + 22, visitor.lion, 'slide'), H: { mood: 'happy' }, P: { mood: 'shock', arms: [140, 140], cls: 'do-shake' } },
    dodo: { tint: 'night', H: { ...ACT.dormir('hector') }, P: { mood: 'shock' } },
    ovni: { tint: 'night', over: up(HX, 74, visitor.ovni, 'fly'), H: { y: -70, mood: 'happy', arms: [150, 150] }, P: { mood: 'shock', arms: [150, 150] } },
    danse: { tint: 'disco', extra: up(380, 260, notes, 'pop', 1.5), H: { mood: 'happy', cls: 'do-dance', arms: [150, 60] }, P: { mood: 'happy', cls: 'do-dance', arms: [60, 150] } },
    cafes: { extra: rain(`<g transform="scale(.8)">${cup}</g>`), H: { mood: 'shock', cls: 'do-shake', arms: [100, 100] }, P: { mood: 'shock' } },
    lune: { tint: 'night', over: up(330, 250, visitor.lune, 'fly'), H: { mood: 'happy', arms: [16, 120] }, P: { mood: 'shock', arms: [120, 20] } },
    nuit: { tint: 'dark', over: up(690, 70, visitor.lune, 'fly', .6), H: { mood: 'sleep', arms: [20, 150] }, P: { mood: 'shock' } },
    sortie: { H: { cls: 'do-leave', arms: [20, 150], mood: 'happy' }, P: { mood: 'shock', arms: [130, 20] } },
    baguette: { H: { costume: 'baguette' }, P: { costume: 'croissant' } },
    elephant: { extra: up(385, FLOOR + 24, visitor.elephant, 'slide'), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'shock', arms: [140, 140] } },
    croissants: { extra: rain(croissant), H: { mood: 'happy', arms: [150, 150] }, P: { mood: 'shock', arms: [170, 170] } },
    chat: { extra: up(PX - 92, FLOOR - 92, cat('smug', .74), 'hop'), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'happy', arms: [80, 20] } },
    petit: { H: { k: .46, mood: 'happy', arms: [150, 150], cls: 'do-dance' }, P: { mood: 'shock' } },
    chanson: { extra: up(HX + 40, 170, notes, 'pop', 1.3), H: { mood: 'talk', cls: 'do-talk', arms: [110, 110] }, P: { mood: 'sad', arms: [168, 168] } },
    fusee: { tint: 'night', over: up(372, 370, visitor.fusee, 'launch'), H: { mood: 'happy', arms: [16, 120] }, P: { mood: 'calm', arms: [120, 20] } },
    hier: { tint: 'old', H: { mood: 'happy' }, P: { mood: 'sad' }, extra: up(380, 150, O(0, 0, 46, '#fff') + cls('rewind2', L('M0 0V-32', INK, 6)) + L('M0 0h20', '#e02f4b', 6)) },
    mer: { extra: `<g class="sea">${P('M-60 340q30-22 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0V520H-60z', '#3cc6ea')}${L('M-60 340q30-22 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0', '#fff', 7)}${at(382, 400, ART.thing.saumon, ' scale(.9)')}</g>`, H: { mood: 'shock', arms: [150, 150], hat: O(0, -34, 0, '#fff') }, P: { mood: 'shock', arms: [150, 150] } },
    gateau: { extra: up(308, FLOOR - 134, ART.thing.gateau, 'pop', 1.5), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'sad', arms: [90, 16] } },
    trains: { extra: `<g class="parade">${Array.from({ length: 10 }, (_, i) => at(i * 88, FLOOR + 34, visitor.train(['#e8304f', '#ffcf33', '#4fd694', '#3cc6ea', '#ff8b3d'][i % 5]))).join('')}</g>`, H: { mood: 'happy', arms: [16, 110] }, P: { mood: 'shock' } },
    girafe: { extra: up(355, FLOOR + 22, visitor.girafe, 'slide'), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'shock', arms: [16, 168] } },
    hotel: { H: { costume: 'hotel' }, P: { mood: 'shock', arms: [70, 70] } },
    barbe: { H: { mood: 'calm', beard: 1 }, P: { mood: 'happy' }, extra: up(80, 110, L('M0 0L60-60M0 0L-30-66M0 0L70 10M-18-40Q14-34 34-34M-10-20Q8-16 48 6', '#fff', 3)) },
    reveil: { extra: up(380, 240, O(-26, -44, 15, '#ffcf33') + O(26, -44, 15, '#ffcf33') + O(0, 0, 46, '#e8304f') + O(0, 0, 34, '#fff') + L('M0 0V-22M0 0l14 8', INK, 6), 'ring'), H: { mood: 'shock', cls: 'do-run', arms: [60, 60] }, P: { mood: 'talk', arms: [140, 16] } },
    cle: { H: { mood: 'full', cls: 'do-eat', arms: [16, 118], held: O(0, -26, 13, '#ffcf33') + O(0, -26, 4, '#fff') + L('M0-12V14M0 6h9M0 14h9', '#ffcf33', 7) }, P: { mood: 'shock', arms: [150, 150] } },
    cheval: { extra: up(375, FLOOR + 22, visitor.cheval, 'slide'), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'calm', arms: [120, 16] } },
    orchestre: { extra: up(380, 210, notes, 'pop', 1.5) + [300, 385, 470].map((x, i) => up(x, FLOOR + 14, F('M-26 0V-60H26V0z', '#1b1533') + F('M-26-60l26 26l26-26z', '#fff') + F('M0-56l-9-5v11zM0-56l9-5v11z', '#e8304f') + O(0, -84, 23, ['#8f5a3a', '#f6cba6', '#c98a5a'][i]) + [-8, 8].map(e => `<circle cx="${e}" cy="-88" r="3" fill="${INK}"/>`).join('') + (i === 1 ? O(0, -26, 22, '#ffcf33') + L('M0-26v-1', INK, 7) : F('M0-74l44-10v26L0-68z', '#ffcf33')), 'bob')).join(''), H: { mood: 'happy', arms: [150, 60] }, P: { mood: 'sad', arms: [168, 168] } },
    tetes: { H: { two: 1, mood: 'happy' }, P: { mood: 'happy', arms: [60, 60] } },
    chatdoc: { extra: up(PX - 92, FLOOR - 92, cat('smug', .74) + at(0, -96, L('M-27-10q27-14 54 0', '#fff', 8) + O(0, -17, 11, '#bff0ff')) + L('M-12-54q12 16 24 0M0-46v14', '#e02f4b', 4), 'hop'), H: { mood: 'happy', arms: [16, 90] }, P: { mood: 'happy', arms: [80, 20] } },
    maman: { extra: up(385, 210, F('M0 40C-54 4-50-40-22-40C-8-40 0-24 0-24S8-40 22-40C50-40 54 4 0 40z', '#ff4f79'), 'beat', 1.2), H: { mood: 'happy', k: .8 }, P: { mood: 'happy', arms: [70, 70] } },
    // the line that keeps the play going
    ok: { H: { mood: 'talk', cls: 'do-talk', arms: [16, 70] }, P: { mood: 'happy' } },
  };

  // ---- painted sets, behind the actors
  const board = (y = FLOOR) => P(`M0 ${y - 34}H760V500H0z`, '#c8742a') + L(`M0 ${y + 6}H760M0 ${y + 40}H760`, '#a9571a', 3), wall = c => P('M0 0H760V400H0z', c);
  const counter = (c, trim) => F(`M${PX - 128} ${FLOOR + 4}V${FLOOR - 92}H${PX + 118}V${FLOOR + 4}z`, c) + F(`M${PX - 140} ${FLOOR - 92}H${PX + 130}v-16H${PX - 140}z`, trim);
  const SET = {
    present: () => wall('#7ddcf2') + O(640, 84, 40, '#ffcf33') + F('M0 400V300Q120 210 260 300T540 290T760 270V400z', '#4fd694') + F('M60 300V190h70v110zM150 300V150h60v150z', '#ff9fc0') + F('M52 190l43-40l43 40zM142 150l38-34l38 34z', '#5a62c9') + board(),
    compound_past: () => wall('#e7c58f') + O(120, 84, 34, '#f4e2b8') + F('M0 400V310Q150 240 300 310T600 300T760 290V400z', '#c29a5c') + F('M480 300V200h60v-40h40v40h60v100z', '#a87c48') + L('M560 150q-10-20 6-34t0-34', '#a87c48', 8) + P(`M0 396H760V500H0z`, '#8f6638') + L('M0 436H760M0 470H760', '#74502a', 3),
    near_future: () => wall('#3a2a86') + [[70, 60], [190, 110], [330, 50], [480, 120], [600, 60], [700, 150], [130, 200], [420, 190]].map(([x, y]) => P(`M${x} ${y - 11}l3 8l8 3l-8 3l-3 8l-3-8l-8-3l8-3z`, '#ffe88a')).join('') + F('M0 400V330Q60 290 110 326Q160 270 230 318Q300 280 360 326Q430 280 500 324Q570 276 640 322Q700 290 760 326V400z', '#ff9fc0') + P('M0 396H760V500H0z', '#7b4fe0') + L('M0 436H760M0 470H760', '#5a35b8', 3),
    fete: () => wall('#ff7fae') + L('M0 60Q190 130 380 60T760 60', INK, 3) + Array.from({ length: 13 }, (_, i) => F(`M${20 + i * 58} ${68 + Math.abs(Math.sin((20 + i * 58) / 380 * Math.PI)) * 26}h30l-15 30z`, ['#ffcf33', '#3cc6ea', '#4fd694', '#fff'][i % 4])).join('') + O(90, 220, 30, '#ffcf33') + O(140, 180, 30, '#3cc6ea') + L('M90 250v130M140 210v170') + board(),
    boulangerie: () => wall('#ffd98a') + R(300, 90, 400, 14, '#a55a2a') + R(300, 190, 400, 14, '#a55a2a') + [330, 420, 510, 600].map(x => at(x, 34, ART.thing.baguette, ' scale(.62)')).join('') + [350, 430, 510, 590, 660].map(x => at(x, 180, croissant)).join('') + R(40, 90, 150, 60, '#fff') + T(115, 132, 'PAIN', 38, '#e02f4b', 'Lilita One') + board(),
    gare: () => wall('#bff0ff') + F('M0 90L380-30L760 90V120H0z', '#5a62c9') + O(110, 190, 44, '#fff') + L('M110 190v-28M110 190h18', INK, 6) + R(250, 140, 236, 110, INK) + [['LYON', '10:20', '4'], ['PARIS', '10:45', '2'], ['LA LUNE', '11:00', '9']].map((r, i) => r.map((t, j) => `<text x="${[264, 372, 458][j]}" y="${170 + i * 30}" font-size="24" font-family="Lilita One" fill="#ffcf33">${t}</text>`).join('')).join('') + board(),
    hotel: () => wall('#2b8f8a') + F('M300 120H700V260H300z', '#a55a2a') + Array.from({ length: 12 }, (_, i) => at(332 + i % 6 * 66, 148 + (i / 6 | 0) * 66, O(0, 0, 8, '#ffcf33') + L('M0 8v22M0 24h8', '#ffcf33', 5))).join('') + F('M40 380V170q50-50 100 0V380z', '#ffe3bd') + O(122, 280, 6, '#ffcf33') + board(),
    cabinet: () => wall('#c9f5e4') + R(320, 90, 120, 160, '#fff') + ['E', 'F P', 'T O Z'].map((t, i) => T(380, 134 + i * 44, t, 40 - i * 8)).join('') + F('M560 240V110q0-14 14-14h70q14 0 14 14v130z', '#fff') + F('M598 130h22v24h24v22h-24v24h-22v-24h-24v-22h24z', '#e02f4b') + board(),
  };
  const FRONT = { boulangerie: () => counter('#fff3d6', '#e8993f'), gare: () => counter('#2747c7', '#ffcf33'), hotel: () => counter('#7a1040', '#ffcf33'), cabinet: () => counter('#fff', '#3cc6ea') };

  // ---- the audience: the people from the street, seen from behind
  const crowd = () => [['#e9e4f5', 60, 1], ['#3a2330', 150], ['#c4552b', 240], ['#ff3f56', 330, 2], ['#5a2f1c', 430], ['#241420', 520, 1], ['#dcd7ee', 610], ['#a4482a', 700]].map(([c, x, k], i) => `<g transform="translate(${x} 512)"><g class="fan" style="animation-delay:${i * 90 % 400}ms">${k === 1 ? O(0, -56, 11, c) : k === 2 ? F('M-8-44q-2-18 8-16q8-10 12 4q8 2 2 14z', c) : ''}${F('M-24-14C-28-54 28-54 24-14z', c)}${F('M-40 20C-36-18 36-18 40 20z', ['#7b4fe0', '#fff', '#22b07d', '#ff3f56', '#2f5fe0', '#ffcf33', '#ff7fae', '#19b5a5'][i])}</g></g>`).join('');
  const curtains = () => `<g class="curtain l">${F('M-20-20H400V520H-20z', '#c21d3f')}${[60, 130, 200, 270, 340].map(x => L(`M${x}-10V510`, '#8f1230', 12)).join('')}</g><g class="curtain r">${F('M360-20H780V520H360z', '#c21d3f')}${[420, 490, 560, 630, 700].map(x => L(`M${x}-10V510`, '#8f1230', 12)).join('')}</g>`;
  // A play's two people, with whatever is going wrong
  const duo = (play, gag) => {
    const g = GAG[gag] || {}, set = play.set, one = (id, x, o = {}, flip) => { const k = (o.k || 1) * 1.16, who = o.as || id; const inner = o.costume ? cls('pup do-wobble', L('M-14 0v-20M14 0v-20', INK, 14) + costume[o.costume]()) : draw(who, { mood: 'calm', ...o, front: (o.front || '') + (o.beard ? cls('grow', F(`M-26 ${top(who) + 48}C-56 ${top(who) + 170}-12 ${top(who) + 210} 0 ${top(who) + 230}C12 ${top(who) + 210} 56 ${top(who) + 170} 26 ${top(who) + 48}Q0 ${top(who) + 66}-26 ${top(who) + 48}z`, '#fff')) : '') + (o.two ? at(46, top(who) + 40, cls('noggin', head(LOOK[who], 'happy'))) : '') }); return `<g transform="translate(${x} ${FLOOR + (o.y || 0) + (flip ? -8 : 8)}) scale(${k})">${inner}</g>`; };
    return SET[set]() + (g.behind || '') + one(play.partner, PX, g.P, true) + (FRONT[set]?.() || '') + one('hector', HX, g.H) + (g.extra || '') + (g.tint ? `<rect class="tint ${g.tint}" width="760" height="500"/>` : '') + (g.over || '');
  };
  return { draw, ACT, SET, GAG, LOOK, cat, face, duo, crowd, curtains, top, at, cls, cup, FLOOR };
})();
