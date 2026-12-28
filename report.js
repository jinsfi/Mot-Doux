// The app opens this page as report/?id=12&word=fenêtre. There is no server: the page only prepares an email.
const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const id = /^\d{1,5}$/.test(query.get('id') ?? '') ? query.get('id') : '';
const known = (query.get('word') ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 60);

$('report').hidden = false;
if (id && known) {
  $('known').hidden = false;
  $('known-word').textContent = known;
  $('unknown').hidden = true;
}

$('report').addEventListener('submit', (event) => {
  event.preventDefault();
  const word = id && known ? known : $('word').value.trim();
  const kind = document.querySelector('input[name="kind"]:checked')?.value;
  if (!word || !kind) {
    $('status').textContent = word ? 'Please choose what’s wrong.' : 'Please tell us which word.';
    (word ? document.querySelector('input[name="kind"]') : $('word')).focus();
    return;
  }
  $('status').textContent = '';
  const details = $('details').value.trim();
  const message = [`Word: ${word}${id ? ` (number ${id})` : ''}`, `What's wrong: ${kind}`, ...(details ? ['', details] : [])].join('\n');
  const email = document.querySelector('#fallback a').textContent;
  $('message').textContent = message;
  $('fallback').hidden = false;
  location.href = `mailto:${email}?subject=${encodeURIComponent(`Mot Doux mistake: ${word}`)}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;
});
