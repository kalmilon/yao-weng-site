const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const noirPage = document.querySelector('.noir-page');
if (noirPage && !reducedMotion) {
  let nextFrame = 0;
  let pointerX = window.innerWidth * 0.72;
  let pointerY = 260;

  document.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (nextFrame) return;

    nextFrame = requestAnimationFrame(() => {
      noirPage.style.setProperty('--spot-x', `${pointerX}px`);
      noirPage.style.setProperty('--spot-y', `${pointerY}px`);
      nextFrame = 0;
    });
  }, { passive: true });
}

document.querySelectorAll('[data-current-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const proposalSelect = document.querySelector('.review-select');
proposalSelect?.addEventListener('change', (event) => {
  const next = event.currentTarget.value;
  if (next) window.location.assign(next);
});

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#concept-menu');

menuButton?.addEventListener('click', () => {
  const open = menu?.classList.toggle('is-open') ?? false;
  menuButton.setAttribute('aria-expanded', String(open));
});

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const revealItems = document.querySelectorAll('.reveal');

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  revealItems.forEach((item) => item.classList.add('is-pending'));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('is-pending');
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -5% 0px', threshold: 0.04 },
  );
  revealItems.forEach((item) => observer.observe(item));
}

const conceptIndex = Number.parseInt(document.body.dataset.conceptIndex ?? '', 10);
const conceptPaths = [
  '/proposals/signal-editorial/',
  '/proposals/operator-console/',
  '/proposals/swiss-systems/',
  '/proposals/after-dark/',
  '/proposals/hard-edges/',
  '/proposals/private-office/',
  '/proposals/player-one/',
  '/proposals/atlantic-modern/',
  '/proposals/systems-atlas/',
  '/proposals/argonotics-studio/',
];

document.addEventListener('keydown', (event) => {
  if (!Number.isFinite(conceptIndex)) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;

  let nextIndex;
  if (event.key === 'ArrowLeft' || event.key === '[') nextIndex = (conceptIndex + conceptPaths.length - 1) % conceptPaths.length;
  if (event.key === 'ArrowRight' || event.key === ']') nextIndex = (conceptIndex + 1) % conceptPaths.length;
  if (nextIndex === undefined) return;

  event.preventDefault();
  window.location.assign(conceptPaths[nextIndex]);
});
