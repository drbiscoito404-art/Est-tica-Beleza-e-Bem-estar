
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Menu mobile
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');

  toggle.setAttribute('aria-expanded', opened);
  toggle.textContent = opened ? '×' : '☰';
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});

// Ano automático no rodapé
document.getElementById('year').textContent =
  new Date().getFullYear();

// WhatsApp
const whatsappNumber = '5588999999999';

const message = encodeURIComponent(
  'Olá! Gostaria de agendar um atendimento na Bella Essence.'
);

document.getElementById('whatsapp-main').href =
  `https://wa.me/${whatsappNumber}?text=${message}`;
