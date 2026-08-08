const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme, persist = true) {
  root.dataset.theme = theme;
  const isDark = theme === 'dark';

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
  }

  themeMeta?.setAttribute('content', isDark ? '#111512' : '#f1efe7');

  if (persist) {
    try {
      localStorage.setItem('yw-theme', theme);
    } catch (_) {
      // Storage can be unavailable in strict privacy modes; the theme still works.
    }
  }
}

setTheme(root.dataset.theme || 'light', false);

themeToggle?.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('[data-reveal]');

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
  );

  revealItems.forEach((item) => {
    item.classList.add('reveal-pending');
    observer.observe(item);
  });
}

document.querySelector('[data-current-year]')?.replaceChildren(String(new Date().getFullYear()));

const navLinks = document.querySelectorAll('.site-nav a');
const watchedSections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && watchedSections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${visible.target.id}`;
        link.toggleAttribute('aria-current', active);
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
  );

  watchedSections.forEach((section) => sectionObserver.observe(section));
}
