(() => {
  const concepts = [
    ['pixel-dither', 'Pixel Dither'],
    ['lavender-helper', 'Lavender Helper'],
    ['people-pledge', 'People-First Poster'],
    ['pastel-pixel', 'Pastel Pixel'],
    ['thirtytwo-bit-cafe', '32-Bit Café'],
    ['small-web-spacecraft', 'Small-Web Spacecraft'],
    ['cookie-free-stamp', 'No-Nonsense Stamp'],
    ['bubblegum-heart', 'Bubblegum Heart'],
    ['made-by-human', 'Made by Human'],
    ['activist-broadsheet', 'Human-First Broadsheet'],
    ['binary-card', 'Binary Archive'],
    ['glitch-collage', 'Glitch Collage'],
    ['melonland-dream', 'Starfield Dream'],
    ['cartoon-society', 'Cartoon Society'],
    ['browser-window', 'Browser Window'],
    ['mascot-social', 'Mascot Social'],
    ['urltown-purple', 'Purple Directory'],
    ['guestbook-95', 'Guestbook 95'],
    ['pixel-botanical', 'Pixel Botanical'],
    ['orange-forge', 'Orange Forge'],
    ['bubbles-y2k', 'Bubbles Y2K'],
    ['special-operations', 'Special Operations'],
    ['minimal-signal', 'Minimal Signal'],
  ];

  const rawIndex = Number.parseInt(document.body.dataset.badgeIndex || '', 10);
  if (!Number.isFinite(rawIndex) || rawIndex < 1 || rawIndex > concepts.length) return;
  if (window.self !== window.top) return;

  const index = rawIndex - 1;
  const previous = concepts[(index + concepts.length - 1) % concepts.length];
  const next = concepts[(index + 1) % concepts.length];
  const host = document.createElement('div');
  host.setAttribute('data-badge-review', '');
  const shadow = host.attachShadow({ mode: 'open' });

  shadow.innerHTML = `
    <style>
      :host { all: initial; }
      .bar {
        position: fixed;
        z-index: 2147483647;
        right: 12px;
        bottom: 12px;
        left: 12px;
        display: grid;
        grid-template-columns: auto minmax(160px, 320px) auto;
        min-height: 46px;
        align-items: center;
        gap: 10px;
        padding: 7px 8px 7px 14px;
        border: 1px solid rgba(255,255,255,.2);
        border-radius: 7px;
        background: rgba(12,12,13,.94);
        color: #f4eedf;
        box-shadow: 0 12px 36px rgba(0,0,0,.34);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 10px;
        line-height: 1;
        backdrop-filter: blur(14px);
      }
      a { color: inherit; text-decoration: none; }
      .home { display: flex; align-items: center; gap: 10px; white-space: nowrap; }
      .home b { color: #d9b85d; font-size: 9px; letter-spacing: .08em; }
      .home span { text-transform: uppercase; letter-spacing: .12em; }
      select {
        width: 100%;
        min-height: 31px;
        padding: 0 30px 0 10px;
        border: 1px solid rgba(255,255,255,.18);
        border-radius: 3px;
        background: #242426;
        color: #fff;
        font: inherit;
      }
      .arrows { display: flex; gap: 5px; }
      .arrows a {
        display: grid;
        width: 32px;
        height: 32px;
        place-items: center;
        border: 1px solid rgba(255,255,255,.2);
        border-radius: 3px;
        font-size: 15px;
      }
      .arrows a:hover, .home:hover { color: #e6c861; }
      @media (max-width: 620px) {
        .bar { right: 7px; bottom: 7px; left: 7px; grid-template-columns: 1fr auto; padding-left: 10px; }
        .home span, select { display: none; }
      }
    </style>
    <aside class="bar" aria-label="Badge mockup review controls">
      <a class="home" href="/badge-lab/"><span>Badge lab</span><b>${String(rawIndex).padStart(2, '0')} / ${concepts.length}</b></a>
      <select aria-label="Choose a mockup">
        ${concepts.map(([slug, title], itemIndex) => `<option value="/badge-lab/${slug}/"${itemIndex === index ? ' selected' : ''}>${String(itemIndex + 1).padStart(2, '0')} — ${title}</option>`).join('')}
      </select>
      <nav class="arrows" aria-label="Previous and next mockup">
        <a href="/badge-lab/${previous[0]}/" aria-label="Previous: ${previous[1]}">←</a>
        <a href="/badge-lab/${next[0]}/" aria-label="Next: ${next[1]}">→</a>
      </nav>
    </aside>`;

  shadow.querySelector('select')?.addEventListener('change', (event) => {
    window.location.assign(event.currentTarget.value);
  });

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;
    if (event.key === 'Escape') window.location.assign('/badge-lab/');
    if (event.key === 'ArrowLeft' || event.key === '[') window.location.assign(`/badge-lab/${previous[0]}/`);
    if (event.key === 'ArrowRight' || event.key === ']') window.location.assign(`/badge-lab/${next[0]}/`);
  });

  document.body.append(host);
})();
