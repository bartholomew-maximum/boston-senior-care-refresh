const form = document.getElementById('leadForm');
const msg = document.getElementById('formMsg');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  msg.textContent = name
    ? `Thanks, ${name}. A care coordinator will contact you shortly.`
    : 'Thanks! A care coordinator will contact you shortly.';
  form.reset();
});
