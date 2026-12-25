// Counts the answers once they are all in. The marking itself needs no script.
for (const quiz of document.querySelectorAll('.quiz')) {
  const items = [...quiz.querySelectorAll('li')], tally = quiz.querySelector('.tally');
  quiz.addEventListener('change', () => {
    const given = items.map((li) => [li, li.querySelector('input:checked')?.value]);
    if (given.some(([, v]) => !v)) return;
    const right = given.filter(([li, v]) => (v === 'y') === li.classList.contains('can')).length;
    tally.textContent = `${right}/${items.length}`; tally.hidden = false;
  });
}
