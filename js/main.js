/**
 * Waguinho Transportes - Página Principal
 * Handlers de formulário e scroll animado
 */

document.querySelector('#orcamento-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Solicitação enviada! Em breve entraremos em contato.');
  e.target.reset();
});

document.querySelector('#contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Mensagem enviada! Obrigado pelo contato.');
  e.target.reset();
});

function smoothScrollTo(el) {
  if (!el) return;
  const headerOffset = 60;
  const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  const startY = window.scrollY;
  const diff = targetY - startY;
  const duration = 600;
  let startT = null;

  function step(t) {
    if (!startT) startT = t;
    const progress = Math.min((t - startT) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    window.scrollTo(0, startY + diff * ease);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelector('#cta-solicite')?.addEventListener('click', () =>
  smoothScrollTo(document.querySelector('#contato'))
);

document.querySelectorAll('.service-main-card, .coverage-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    smoothScrollTo(document.querySelector('#contato'));
  });
});
