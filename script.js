const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();


// Add the business WhatsApp number in international format, digits only.
// Australian example: 614XXXXXXXX (do not include +, spaces or brackets).
const BUSINESS_WHATSAPP = '61414228208';

function openWhatsApp(message) {
  const url = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('[data-whatsapp-link]').forEach(button => {
  button.addEventListener('click', () => {
    openWhatsApp('Hello TO FORTY PTY LIMITED, I would like to enquire about your services.');
  });
});

document.getElementById('quoteForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent('Quote request - TO FORTY PTY LIMITED');
  const body = encodeURIComponent(
    `Hello TO FORTY PTY LIMITED,\\n\\nI would like to request a quote.\\n\\n` +
    `Name: ${data.get('name')}\\n` +
    `Phone: ${data.get('phone')}\\n` +
    `Email: ${data.get('email') || 'Not provided'}\\n` +
    `Service: ${data.get('service')}\\n` +
    `Job details: ${data.get('details') || 'Not provided'}`
  );
  window.location.href = `mailto:ToFortyhr@gmail.com?subject=${subject}&body=${body}`;
});
