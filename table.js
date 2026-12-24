// Lets you pick things up and move them on the front page, with a mouse or pen.
// Nothing is saved: they are back in place the next time the page opens.
const fine = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
const back = document.querySelector('.hint button');
const things = [...document.querySelectorAll('.thing')];
let top = 10;
const putBack = [];
for (const thing of things) {
  let start = null, at = [0, 0], moved = false;
  const place = () => { thing.style.setProperty('--dx', `${at[0]}px`); thing.style.setProperty('--dy', `${at[1]}px`); };
  thing.addEventListener('dragstart', (e) => e.preventDefault());
  thing.addEventListener('pointerdown', (e) => {
    if (!fine.matches || e.button || e.pointerType === 'touch') return;
    start = [e.clientX - at[0], e.clientY - at[1]];
    moved = false;
  });
  addEventListener('pointermove', (e) => {
    if (!start) return;
    const to = [e.clientX - start[0], e.clientY - start[1]];
    if (!moved) {
      if (Math.hypot(to[0] - at[0], to[1] - at[1]) < 5) return; // still a click
      moved = true;
      thing.style.zIndex = ++top;
      thing.classList.add('held');
      back.hidden = false;
    }
    at = to;
    place();
  });
  const drop = () => { start = null; thing.classList.remove('held'); };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  thing.addEventListener('click', (e) => { if (moved) e.preventDefault(); moved = false; }, true);
  putBack.push(() => { at = [0, 0]; place(); thing.style.zIndex = ''; });
}
back.addEventListener('click', () => { putBack.forEach((f) => f()); back.hidden = true; });
