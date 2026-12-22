// Sends the contact form without leaving the page, so a failed send never loses
// what someone wrote. Without JavaScript the form still works the ordinary way.
const form = document.getElementById('contact-form');
const said = document.getElementById('contact-status');
const button = form.querySelector('button');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  said.textContent = 'Sending…';
  try {
    const fields = new FormData(form);
    fields.delete('redirect');
    const reply = await fetch(form.action, { method: 'POST', body: fields, headers: { Accept: 'application/json' } });
    const answer = await reply.json();
    if (!reply.ok || !answer.success) throw new Error(answer.message);
    form.hidden = true;
    said.textContent = 'Thank you. Your note is on its way to me.';
  } catch {
    said.textContent = 'That did not send, and your note is still here. Please try again in a little while.';
  }
  button.disabled = false;
  said.focus();
});
