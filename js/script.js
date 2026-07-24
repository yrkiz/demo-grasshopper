// ==========================================================================
//  GrassHopper — site interactions
// ==========================================================================

// ---- 1. Sticky nav background on scroll ----------------------------------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- 2. Reveal elements on scroll ----------------------------------------
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .14 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---- 3. Booking form → WhatsApp ------------------------------------------
const WHATSAPP_NUMBER = "601153936727";

const form = document.getElementById('bookForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();

  // simple required-field validation
  const required = ['bf-name', 'bf-phone', 'bf-service', 'bf-area'];
  let ok = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    const empty = !el.value.trim();
    el.classList.toggle('err', empty);
    if (empty) ok = false;
  });
  if (!ok) { document.querySelector('.err').focus(); return; }

  const val = id => (document.getElementById(id).value || '').trim();
  const line = (label, v) => v ? `${label}: ${v}\n` : '';

  let msg = `Hi GrassHopper! 🌱 I'd like to book a service.\n\n`;
  msg += line('Name', val('bf-name'));
  msg += line('Phone', val('bf-phone'));
  msg += line('Service', val('bf-service'));
  msg += line('Frequency', val('bf-plan'));
  msg += line('Area', val('bf-area'));
  msg += line('Preferred date', val('bf-date'));
  msg += line('Address', val('bf-address'));
  msg += line('Notes', val('bf-notes'));

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});

// clear error styling as the user types
form.querySelectorAll('input,select').forEach(el =>
  el.addEventListener('input', () => el.classList.remove('err'))
);

// ---- 4. Mobile nav toggle ------------------------------------------------
const links = document.querySelector('.nav-links');
document.getElementById('burger').addEventListener('click', () => {
  const open = links.style.display === 'flex';
  Object.assign(links.style, open
    ? { display: 'none' }
    : {
        display: 'flex', position: 'absolute', top: '74px', left: 0, right: 0,
        background: 'rgba(7,35,24,.97)', flexDirection: 'column',
        padding: '22px 28px', gap: '20px', borderBottom: '1px solid rgba(255,255,255,.1)'
      });
});
