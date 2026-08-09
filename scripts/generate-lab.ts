import { $ } from 'bun';

type SectionName = 'work' | 'writing' | 'about' | 'consult';

type Concept = {
  slug: string;
  number: string;
  name: string;
  mode: string;
  description: string;
  strategy: string;
  headline: string;
  intro: string;
  primaryLabel: string;
  primaryHref: string;
  photo: string;
  photoAlt: string;
  palette: string[];
  order: SectionName[];
};

const concepts: Concept[] = [
  {
    slug: 'signal-editorial',
    number: '01',
    name: 'Signal Editorial',
    mode: 'Recommended · Personal authority',
    description: 'An intelligent editorial portfolio: generous type, tactile paper, sharp evidence, and a portrait that feels human rather than corporate.',
    strategy: 'Best all-round balance of personality, technical credibility, reading depth, and consulting conversion.',
    headline: 'I make hard systems <em>clear enough to use.</em>',
    intro: 'I’m Yao Weng, a founding engineer at MindFront in Cape Town. I work across architecture, product, interfaces, integrations, and operations. I also help build games and make small tools for myself.',
    primaryLabel: 'See selected work',
    primaryHref: '#work',
    photo: 'portrait.webp',
    photoAlt: 'Yao Weng in a blue suit, standing outdoors',
    palette: ['#efece2', '#182018', '#d8ff62', '#f06f55'],
    order: ['work', 'writing', 'about', 'consult'],
  },
  {
    slug: 'operator-console',
    number: '02',
    name: 'Operator Console',
    mode: 'Technical · Dense · Live-system energy',
    description: 'A dark operating console for a systems builder. Dense information, status language, terminal rhythm, and evidence presented as instrumentation.',
    strategy: 'Strongest for engineering leadership, technical founders, and buyers who value operational depth.',
    headline: 'Systems online.<br><em>Ambiguity contained.</em>',
    intro: 'Founding engineer. Product operator. Game-system builder. I map the whole mechanism, find the point of leverage, and ship the part that changes what happens next.',
    primaryLabel: 'Inspect the work',
    primaryHref: '#work',
    photo: 'suit-profile.webp',
    photoAlt: 'Yao Weng in a blue suit, photographed in profile outdoors',
    palette: ['#08110f', '#b7ff7a', '#69d5c0', '#dce8df'],
    order: ['work', 'about', 'writing', 'consult'],
  },
  {
    slug: 'swiss-systems',
    number: '03',
    name: 'Swiss Systems',
    mode: 'Precise · Modernist · High confidence',
    description: 'An uncompromising modernist grid with oversized typography, hard rules, numbered evidence, and almost no decoration.',
    strategy: 'Signals clarity and senior judgement; especially credible for product, design, and systems consulting.',
    headline: 'Engineering,<br>with <em>judgement.</em>',
    intro: 'I build the operating layer between a difficult problem and the person responsible for solving it—across AI infrastructure, product interfaces, games, and small tools.',
    primaryLabel: 'Selected systems',
    primaryHref: '#work',
    photo: 'portrait.webp',
    photoAlt: 'Yao Weng in a blue suit, standing outdoors',
    palette: ['#f5f4ef', '#0a0a0a', '#ff3b30', '#b9b8b2'],
    order: ['work', 'about', 'writing', 'consult'],
  },
  {
    slug: 'after-dark',
    number: '04',
    name: 'After Dark',
    mode: 'Cinematic · Artistic · Personal',
    description: 'A cinematic long-form profile built around atmosphere, photography, quiet motion, and selective gold typography.',
    strategy: 'The most memorable personal brand; ideal when creative range matters as much as engineering credibility.',
    headline: 'Build the mechanism.<br><em>Keep the mystery.</em>',
    intro: 'I move between software, story, operations, and interface—making complex systems legible without sanding off the part that makes them worth caring about.',
    primaryLabel: 'Enter the portfolio',
    primaryHref: '#work',
    photo: 'suit-wide.webp',
    photoAlt: 'Yao Weng in a blue suit beside the water',
    palette: ['#080808', '#f2eadc', '#c6a96b', '#6f1f20'],
    order: ['about', 'work', 'writing', 'consult'],
  },
  {
    slug: 'hard-edges',
    number: '05',
    name: 'Hard Edges',
    mode: 'Neo-brutalist · Loud · Internet-native',
    description: 'Loud colour, hard borders, oversized labels, blunt claims, and playful physicality. Deliberately impossible to confuse with a template.',
    strategy: 'Highest memorability and energy; useful for attracting ambitious, unconventional product work.',
    headline: 'I BUILD USEFUL<br><em>WEIRD THINGS.</em>',
    intro: 'AI infrastructure. Game systems. Reverse-engineered APIs. Tiny CLIs. If the problem is awkward, under-specified, and important, I’m interested.',
    primaryLabel: 'Show me proof',
    primaryHref: '#work',
    photo: 'studio.webp',
    photoAlt: 'A casual portrait of Yao Weng wearing sunglasses',
    palette: ['#f4ff42', '#111111', '#ff6ca8', '#6c8cff'],
    order: ['work', 'writing', 'consult', 'about'],
  },
  {
    slug: 'private-office',
    number: '06',
    name: 'Private Office',
    mode: 'Quiet luxury · Trusted advisor',
    description: 'Restrained typography, warm neutrals, composed photography, and prose-led authority. More private office than software landing page.',
    strategy: 'Best fit for discreet, high-trust consulting relationships and senior decision makers.',
    headline: 'Clarity for work<br><em>that carries weight.</em>',
    intro: 'I help teams understand difficult systems, choose the right intervention, and build it properly—from the architecture beneath the product to the last consequential interaction.',
    primaryLabel: 'Read my approach',
    primaryHref: '#about',
    photo: 'seated.webp',
    photoAlt: 'Yao Weng seated in a grey suit and smiling',
    palette: ['#ebe5d8', '#2c261f', '#7f5e3e', '#b8aa94'],
    order: ['about', 'work', 'writing', 'consult'],
  },
  {
    slug: 'player-one',
    number: '07',
    name: 'Player One',
    mode: 'Game manual · Narrative · Curious',
    description: 'A portfolio as an unusually serious game manual: missions, systems, field notes, inventory, and a visible path through the work.',
    strategy: 'Makes the game-development lineage a genuine differentiator without turning the site into a novelty.',
    headline: 'Every system<br>teaches you <em>how to play.</em>',
    intro: 'I started in games and kept the useful parts: attention, feedback, consequence, pacing, and respect for the person on the other side of the machine.',
    primaryLabel: 'Start campaign',
    primaryHref: '#work',
    photo: 'event.webp',
    photoAlt: 'Yao Weng smiling in a light suit at an evening event',
    palette: ['#efe3c1', '#3b1017', '#e24831', '#1c4b45'],
    order: ['work', 'writing', 'about', 'consult'],
  },
  {
    slug: 'atlantic-modern',
    number: '08',
    name: 'Atlantic Modern',
    mode: 'Cape Town · Optimistic · Product-led',
    description: 'Oceanic colour, warm sand, soft geometry, and bright editorial cards. A distinctly Cape Town identity without tourist clichés.',
    strategy: 'Friendly and highly approachable while still reading as senior, sophisticated, and technically credible.',
    headline: 'Complex work,<br><em>made breathable.</em>',
    intro: 'From Cape Town, I build products and operating systems that replace noise with a clear next move—across enterprise AI, indie games, and tools close to home.',
    primaryLabel: 'Meet the work',
    primaryHref: '#work',
    photo: 'suit-wide.webp',
    photoAlt: 'Yao Weng in a blue suit beside the water',
    palette: ['#dceff1', '#103f49', '#f4c472', '#ef6c55'],
    order: ['about', 'work', 'writing', 'consult'],
  },
  {
    slug: 'systems-atlas',
    number: '09',
    name: 'Systems Atlas',
    mode: 'Blueprint · Architectural · Rigorous',
    description: 'A blueprint-like technical atlas: coordinates, crosshairs, modular panels, system maps, and disciplined cyan-on-blue contrast.',
    strategy: 'Most explicit expression of systems thinking; ideal for complex technical and operational engagements.',
    headline: 'Map the whole.<br><em>Move the right part.</em>',
    intro: 'I turn tangled domains into models, interfaces, and working software. The output may be an AI platform, a launch system, or a one-purpose tool; the method stays coherent.',
    primaryLabel: 'Open the atlas',
    primaryHref: '#work',
    photo: 'suit-profile.webp',
    photoAlt: 'Yao Weng in a blue suit, photographed in profile outdoors',
    palette: ['#072c55', '#d8f6ff', '#44d4e6', '#ffbf5b'],
    order: ['work', 'about', 'writing', 'consult'],
  },
  {
    slug: 'argonotics-studio',
    number: '10',
    name: 'Argonotics Studio',
    mode: 'Conversion-first · Consulting · Decisive',
    description: 'A business-forward studio site: the offer is immediate, proof arrives early, and every path ends in a specific conversation.',
    strategy: 'Strongest direct-response option for converting qualified consulting leads through Argonotics.',
    headline: 'Bring me the part<br><em>that refuses to work.</em>',
    intro: 'Through Argonotics, I help small teams and serious operators diagnose messy product systems, build the missing layer, and leave with something that works without theatre.',
    primaryLabel: 'Start a conversation',
    primaryHref: '#consult',
    photo: 'portrait.webp',
    photoAlt: 'Yao Weng in a blue suit, standing outdoors',
    palette: ['#151515', '#f5f0e8', '#ff623d', '#d7ff63'],
    order: ['consult', 'work', 'writing', 'about'],
  },
];

const links = {
  email: 'mailto:yao.weng25@outlook.com',
  consultEmail: 'mailto:yao.weng25@outlook.com?subject=Argonotics%20project%20conversation',
  linkedin: 'https://za.linkedin.com/in/yao-weng-0089a4294',
  github: 'https://github.com/kalmilon',
  appleMusic: 'https://github.com/kalmilon/apple-music',
  synthgrid: 'https://mindfront.ai/synthgrid',
  fingerbox: 'https://store.steampowered.com/app/4148990/Fingerbox/',
};

const canonicalOrigin = 'https://yaoweng.me';
const siteTitle = 'Yao Weng — Founding Engineer & AI Systems Builder';
const siteTitleMarkup = 'Yao Weng — Founding Engineer &amp; AI Systems Builder';
const siteDescription = 'Yao Weng is a founding engineer at MindFront in Cape Town, building SynthGrid across AI infrastructure, product, integrations, deployment, and operations.';
const sitePublishedAt = '2026-08-09T14:00:00+02:00';
const siteModifiedAt = '2026-08-09T14:30:00+02:00';
const socialImage = `${canonicalOrigin}/assets/social-card.jpg`;
const profileImage = `${canonicalOrigin}/assets/portrait.webp`;

function jsonLd(data: unknown) {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;
}

function personStructuredData() {
  return {
    '@type': 'Person',
    '@id': `${canonicalOrigin}/#yao-weng`,
    name: 'Yao Weng',
    url: `${canonicalOrigin}/`,
    image: profileImage,
    jobTitle: 'Founding Engineer',
    description: 'Founding engineer at MindFront working across AI systems, product engineering, integrations, deployment, and operations.',
    homeLocation: {
      '@type': 'Place',
      name: 'Cape Town, South Africa',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'MindFront',
      url: 'https://mindfront.ai/',
    },
    sameAs: [links.linkedin, links.github],
    knowsAbout: [
      'AI systems',
      'Product engineering',
      'Software integrations',
      'Deployment and operations',
      'Game development',
      'Developer tools',
    ],
  };
}

function renderHomepageStructuredData() {
  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${canonicalOrigin}/#website`,
        url: `${canonicalOrigin}/`,
        name: 'Yao Weng',
        alternateName: ['yaoweng.me'],
        description: siteDescription,
        inLanguage: 'en-ZA',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${canonicalOrigin}/#profile-page`,
        url: `${canonicalOrigin}/`,
        name: siteTitle,
        description: siteDescription,
        dateCreated: sitePublishedAt,
        dateModified: siteModifiedAt,
        inLanguage: 'en-ZA',
        isPartOf: { '@id': `${canonicalOrigin}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: socialImage,
          width: 1200,
          height: 630,
        },
        mainEntity: personStructuredData(),
        hasPart: articles.map((article) => ({
          '@type': 'BlogPosting',
          '@id': `${canonicalOrigin}/writing/${article.slug}/#article`,
          url: `${canonicalOrigin}/writing/${article.slug}/`,
          headline: article.title,
          description: article.description,
          datePublished: sitePublishedAt,
          author: { '@id': `${canonicalOrigin}/#yao-weng` },
        })),
      },
    ],
  });
}

const external = (href: string, label: string, className = '') =>
  `<a${className ? ` class="${className}"` : ''} href="${href}" target="_blank" rel="noopener">${label}<span aria-hidden="true">↗</span></a>`;

function arrow() {
  return '<span aria-hidden="true">↗</span>';
}

function renderWork() {
  return `
    <section class="lab-section work-section" id="work" aria-labelledby="work-title">
      <header class="section-intro reveal">
        <p class="section-index">01 / Selected work</p>
        <h2 id="work-title">Selected work.</h2>
        <p>A few things I can discuss publicly. My role usually crosses product and engineering, so these notes focus on what I actually built or owned.</p>
      </header>

      <div class="case-grid">
        <article class="case case-lead reveal">
          <div class="case-number">A / 01</div>
          <div class="case-copy">
            <p class="case-label">MindFront · Founding engineer</p>
            <h3>SynthGrid</h3>
            <p class="case-deck">MindFront’s AI system for connecting models to the software a business already uses.</p>
            <p>I’m a founding engineer at MindFront. I work on SynthGrid’s core platform, integrations, web app, approval flows, deployment, and internal tooling. The details vary, but the job is consistent: make the automation useful and make its actions understandable.</p>
            <dl class="case-facts">
              <div><dt>Product</dt><dd>AI connected to existing business systems.</dd></div>
              <div><dt>My work</dt><dd>Platform, product, integrations, interface, and operations.</dd></div>
              <div><dt>Constraint</dt><dd>Permissions, a clear record of each action, and a way to stop it.</dd></div>
            </dl>
            ${external(links.synthgrid, 'Read the SynthGrid docs', 'arrow-link')}
          </div>
          <div class="case-art synth-art" aria-hidden="true">
            <span class="orbit orbit-a"></span><span class="orbit orbit-b"></span><span class="orbit orbit-c"></span>
            <strong>S</strong><i>context</i><i>action</i><i>memory</i>
          </div>
        </article>

        <article class="case case-game reveal">
          <div class="case-number">B / 02</div>
          <div class="case-copy">
            <p class="case-label">Agnomen · Development and launch</p>
            <h3>Fingerbox</h3>
            <p class="case-deck">A first-person puzzle game by Agnomen, coming soon on Steam.</p>
            <p>I help with development and own much of the launch work. I built a map of gameplay questions and dependencies, a research and decision system for the team, and an interactive web experience that extends the game’s fiction.</p>
            <div class="case-actions">
              ${external(links.fingerbox, 'Fingerbox on Steam', 'arrow-link')}
              <a class="arrow-link" href="/writing/game-around-the-game/">How we are launching it ${arrow()}</a>
            </div>
          </div>
          <div class="case-art game-art" aria-hidden="true">
            <span class="game-box"><i></i><b>?</b></span>
            <span class="game-path"></span>
            <small>CURIOUS / 01</small>
          </div>
        </article>

        <article class="case case-glean reveal">
          <div class="case-number">C / 03</div>
          <div class="case-copy">
            <p class="case-label">Independent tool · Local-first</p>
            <h3>Glean</h3>
            <p class="case-deck">A local command-line tool for public social research and transcription.</p>
            <p>Glean finds public profiles, posts, and media, saves their metadata, and transcribes video locally. Its output is ordinary JSON and text on disk, so it can be inspected, reused, or deleted without an account.</p>
            <ul class="tag-row" aria-label="Glean characteristics"><li>Local transcription</li><li>JSON and text</li><li>No default API key</li></ul>
            <span class="availability">Private working tool</span>
          </div>
          <div class="case-art glean-art" aria-hidden="true">
            <span>PUBLIC SIGNAL</span><span>LOCAL MODEL</span><span>FILES ON DISK</span>
            <b>→</b>
          </div>
        </article>

        <article class="case case-music reveal">
          <div class="case-number">D / 04</div>
          <div class="case-copy">
            <p class="case-label">Open source · Personal utility</p>
            <h3>Apple Music CLI</h3>
            <p class="case-deck">A command-line tool that builds real Apple Music playlists from a list of songs.</p>
            <p>It searches and matches tracks, creates and edits playlists, and writes listening guides. It uses the web player’s API, so it does not require an Apple Developer account.</p>
            ${external(links.appleMusic, 'View source on GitHub', 'arrow-link')}
          </div>
          <div class="case-art music-art" aria-hidden="true"><i></i><i></i><i></i><i></i><b>♪</b></div>
        </article>
      </div>

      <div class="tool-shelf reveal" aria-label="More tools from the workshop">
        <div class="shelf-heading"><p>Other small tools</p><span>Built because I wanted them.</span></div>
        <article><span>01</span><h3>Voice Memo Search</h3><p>Extract and search Apple’s on-device transcripts directly from recordings.</p></article>
        <article><span>02</span><h3>Maps List Builder</h3><p>Research places, remove duplicates, and save the result to a real Google Maps list.</p></article>
        <article><span>03</span><h3>Carbonite</h3><p>Search and inspect listings from a marketplace that has no useful API.</p></article>
        <article><span>04</span><h3>Pi, employed</h3><p>A Raspberry Pi setup that does useful work instead of sitting in a drawer.</p></article>
      </div>
    </section>`;
}

function renderWriting() {
  return `
    <section class="lab-section writing-section" id="writing" aria-labelledby="writing-title">
      <header class="section-intro reveal">
        <p class="section-index">02 / Writing</p>
        <h2 id="writing-title">Writing.</h2>
        <p>Notes on games, AI products, and the small tools I build for myself.</p>
      </header>
      <div class="writing-grid">
        <a class="essay-card essay-featured reveal" href="/writing/game-around-the-game/">
          <span class="essay-meta">Games · Product systems · 8 min</span>
          <h3>Building the game around the game</h3>
          <p>For Fingerbox, I built a connected view of gameplay, evidence, dependencies, and launch work. This is why.</p>
          <span class="read-more">Read article ${arrow()}</span>
        </a>
        <a class="essay-card reveal" href="/writing/human-judgement/">
          <span class="essay-meta">AI systems · Product · 6 min</span>
          <h3>Approval is part of the product</h3>
          <p>What an approval screen needs to show before AI changes a real system.</p>
          <span class="read-more">Read essay ${arrow()}</span>
        </a>
        <a class="essay-card reveal" href="/writing/useful-little-things/">
          <span class="essay-meta">Tools · Local-first · 5 min</span>
          <h3>In praise of the useful little thing</h3>
          <p>Why I keep personal tools local, narrow, and easy to inspect.</p>
          <span class="read-more">Read essay ${arrow()}</span>
        </a>
      </div>
    </section>`;
}

function renderAbout() {
  return `
    <section class="lab-section about-section" id="about" aria-labelledby="about-title">
      <header class="section-intro reveal">
        <p class="section-index">03 / About</p>
        <h2 id="about-title">About.</h2>
      </header>
      <div class="about-layout">
        <div class="about-story reveal">
          <p class="lead">I’m an engineer in Cape Town.</p>
          <p>I started with F# and game development. Since then I have worked on enterprise AI, reverse-engineered APIs, local transcription, web products, and the plumbing around them.</p>
          <p>At MindFront I move between architecture, product decisions, integrations, interface details, deployment, and operations. I like that range because it lets me follow a bug or a product decision until it is actually resolved.</p>
          <p>Away from work I usually end up building a small tool, taking a Raspberry Pi apart, or finding out how an undocumented system behaves.</p>
          <div class="social-proof">
            ${external(links.linkedin, 'LinkedIn', 'social-link')}
            ${external(links.github, 'GitHub', 'social-link')}
            <a class="social-link" href="${links.email}">Email ${arrow()}</a>
          </div>
        </div>
        <figure class="about-photo reveal">
          <img src="/assets/portrait.webp" alt="Yao Weng in a blue suit, standing outdoors" width="360" height="540" loading="lazy">
          <figcaption>Cape Town · systems, products, games, tools</figcaption>
        </figure>
        <div class="timeline reveal">
          <article><span>Weekdays</span><h3>MindFront</h3><p>SynthGrid’s product, platform, integrations, interface, and operations.</p></article>
          <article><span>Also</span><h3>Fingerbox</h3><p>Game development, launch work, research, and an unusually strange website.</p></article>
          <article><span>At home</span><h3>Small tools</h3><p>Software for voice memos, maps, music, research, and whatever annoyed me last.</p></article>
        </div>
      </div>
      <div class="principle-strip reveal">
        <article><span>01</span><h3>Read the source.</h3><p>Documentation helps. Running code and real user behaviour settle the argument.</p></article>
        <article><span>02</span><h3>Finish the loop.</h3><p>A small tool that reaches a usable result beats half a platform.</p></article>
        <article><span>03</span><h3>Show your work.</h3><p>Keep sources, logs, approvals, and reasons close to the decision.</p></article>
        <article><span>04</span><h3>Make it reversible.</h3><p>Prefer previews, explicit confirmation, and a clean way back.</p></article>
      </div>
    </section>`;
}

function renderConsult() {
  return `
    <section class="lab-section consult-section" id="consult" aria-labelledby="consult-title">
      <div class="consult-pitch reveal">
        <p class="section-index">04 / Consulting</p>
        <h2 id="consult-title">Independent consulting.</h2>
        <p class="consult-lead">Argonotics is the name I use for independent work. I take on a small number of projects where product, software, and operations have become tangled.</p>
        <a class="primary-cta" href="${links.consultEmail}">Email me about a project ${arrow()}</a>
        <p class="microcopy">Tell me what should happen, what happens now, and who owns the result.</p>
      </div>
      <div class="offer-grid reveal">
        <article><span>01 / Review</span><h3>Product and system review</h3><p>I trace the current workflow, identify the important failure points, and deliver written findings with a practical implementation path.</p><small>Useful when the team agrees something is wrong but not where to intervene.</small></article>
        <article><span>02 / Build</span><h3>A focused build</h3><p>I design and ship a bounded internal tool, integration, workflow, prototype, or product surface.</p><small>Useful when the problem is understood and somebody owns the result.</small></article>
        <article><span>03 / Join</span><h3>Technical partner</h3><p>I work alongside a small team on a defined problem, from product decisions through implementation.</p><small>Useful when one person needs to hold product and engineering together.</small></article>
      </div>
      <div class="fit-check reveal">
        <p><strong>Best when</strong> there is a real workflow, a clear owner, and permission to change how it works.</p>
        <p><strong>Start with</strong> the current process, the failure you keep seeing, and what a good result would be.</p>
      </div>
    </section>`;
}

const sectionRenderers: Record<SectionName, () => string> = {
  work: renderWork,
  writing: renderWriting,
  about: renderAbout,
  consult: renderConsult,
};

function navLinks() {
  return `
    <a href="#work">Work</a>
    <a href="#writing">Writing</a>
    <a href="#about">About</a>
    <a href="#consult">Consulting</a>`;
}

function reviewBar(concept: Concept, index: number) {
  const previous = concepts[(index - 1 + concepts.length) % concepts.length];
  const next = concepts[(index + 1) % concepts.length];
  return `
    <aside class="review-bar" aria-label="Design proposal controls">
      <a class="review-home" href="/proposals/"><span>Private design lab</span><b>${concept.number} / 10</b></a>
      <label class="review-select-label">Concept
        <select class="review-select" aria-label="Choose a design concept">
          ${concepts.map((item) => `<option value="/proposals/${item.slug}/"${item.slug === concept.slug ? ' selected' : ''}>${item.number} — ${item.name}</option>`).join('')}
        </select>
      </label>
      <div class="review-arrows">
        <a href="/proposals/${previous.slug}/" aria-label="Previous concept: ${previous.name}">←</a>
        <a href="/proposals/${next.slug}/" aria-label="Next concept: ${next.name}">→</a>
      </div>
    </aside>`;
}

function renderHomepage() {
  return `<!doctype html>
<html lang="en-ZA">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#eeeadf">
    <meta name="description" content="${siteDescription}">
    <meta name="author" content="Yao Weng">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta property="og:type" content="profile">
    <meta property="og:site_name" content="Yao Weng">
    <meta property="og:locale" content="en_ZA">
    <meta property="profile:first_name" content="Yao">
    <meta property="profile:last_name" content="Weng">
    <meta property="og:title" content="${siteTitleMarkup}">
    <meta property="og:description" content="${siteDescription}">
    <meta property="og:url" content="${canonicalOrigin}/">
    <meta property="og:image" content="${socialImage}">
    <meta property="og:image:secure_url" content="${socialImage}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Portrait of Yao Weng in a blue suit on a warm editorial background">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${siteTitleMarkup}">
    <meta name="twitter:description" content="${siteDescription}">
    <meta name="twitter:image" content="${socialImage}">
    <meta name="twitter:image:alt" content="Portrait of Yao Weng in a blue suit on a warm editorial background">
    <link rel="canonical" href="${canonicalOrigin}/">
    <link rel="author" href="${canonicalOrigin}/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="stylesheet" href="/assets/lab.css">
    <script src="/assets/lab.js" type="module"></script>
    ${renderHomepageStructuredData()}
    <title>${siteTitleMarkup}</title>
  </head>
  <body class="one-page">
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="one-shell">
      <header class="one-nav">
        <a class="one-brand" href="#top" aria-label="Yao Weng, home">
          <span>YW</span>
          <strong>Yao Weng</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
        </nav>
        <a class="one-nav-link" href="${links.email}">Let’s talk ${arrow()}</a>
      </header>

      <main id="main">
        <section class="one-hero" id="top" aria-labelledby="one-title">
          <div class="one-hero-copy reveal">
            <p class="one-kicker"><i aria-hidden="true"></i> Founding engineer · Cape Town</p>
            <h1 id="one-title">I build software <em>from the core system to the screen.</em></h1>
            <p class="one-intro">I’m Yao Weng, a founding engineer at MindFront. Most of my time goes into SynthGrid: platform, product, integrations, deployment, and the operational work that keeps it running.</p>
            <div class="one-actions">
              <a class="one-button one-button-dark" href="#work">See the work ${arrow()}</a>
              ${external(links.linkedin, 'LinkedIn', 'one-text-link')}
            </div>
          </div>

          <figure class="one-portrait reveal">
            <div class="one-portrait-backdrop" aria-hidden="true"></div>
            <img src="/assets/portrait.webp" alt="Yao Weng in a blue suit, standing outdoors" width="720" height="1008" fetchpriority="high">
            <figcaption><span>Yao Weng</span><span>Cape Town · 2026</span></figcaption>
            <div class="one-role-card"><span>Current focus</span><strong>SynthGrid</strong><small>Product + engineering</small></div>
          </figure>
        </section>

        <dl class="one-proof reveal" aria-label="At a glance">
          <div><dt>Role</dt><dd>Founding engineer</dd></div>
          <div><dt>Core work</dt><dd>SynthGrid</dd></div>
          <div><dt>Range</dt><dd>System → interface</dd></div>
          <div><dt>Based</dt><dd>Cape Town</dd></div>
        </dl>

        <section class="one-work" id="work" aria-labelledby="one-work-title">
          <header class="one-section-head reveal">
            <p>Selected work / 01–03</p>
            <h2 id="one-work-title">What I’ve built.</h2>
          </header>

          <div class="one-work-grid">
            <article class="one-project one-synth reveal">
              <div class="one-project-head">
                <p>01 / MindFront · Primary focus</p>
                <span>Founding engineer</span>
              </div>
              <div class="one-synth-copy">
                <h3>SynthGrid</h3>
                <p class="one-project-deck">AI connected to the software a business already uses.</p>
                <p>I work across the core platform, web product, integrations, approval system, deployment, and day-to-day operations.</p>
                ${external(links.synthgrid, 'Explore SynthGrid', 'one-card-link')}
              </div>
              <div class="one-system-map" aria-label="SynthGrid scope: context, action, approval, and record">
                <span class="one-map-node one-map-context">Context</span>
                <span class="one-map-node one-map-action">Action</span>
                <strong>S</strong>
                <span class="one-map-node one-map-approval">Approval</span>
                <span class="one-map-node one-map-record">Record</span>
                <i class="one-map-line one-map-line-a" aria-hidden="true"></i>
                <i class="one-map-line one-map-line-b" aria-hidden="true"></i>
              </div>
              <ul class="one-scope" aria-label="Areas of work">
                <li>Core platform</li><li>Web app</li><li>Integrations</li><li>Approval flows</li><li>Deployments</li><li>Operations</li>
              </ul>
            </article>

            <article class="one-project one-fingerbox reveal">
              <div class="one-project-head"><p>02 / Agnomen</p><span>Game + launch</span></div>
              <div class="one-finger-mark" aria-hidden="true"><span>?</span><i></i></div>
              <h3>Fingerbox</h3>
              <p>I help build the game and handle much of its launch work, including the team’s gameplay and decision map and the web experience around it.</p>
              <div class="one-project-links">
                ${external(links.fingerbox, 'Steam', 'one-card-link')}
                <a class="one-card-link" href="/writing/game-around-the-game/">Case note ${arrow()}</a>
              </div>
            </article>

            <article class="one-project one-tools reveal">
              <div class="one-project-head"><p>03 / Workshop</p><span>Small, useful software</span></div>
              <h3>Tools that finish the job.</h3>
              <ul class="one-tool-list">
                <li><a href="${links.appleMusic}" target="_blank" rel="noopener"><strong>Apple Music CLI</strong><span>Open source ${arrow()}</span></a></li>
                <li><strong>Glean</strong><span>Local research + transcription</span></li>
                <li><strong>Voice Memo Search</strong><span>On-device transcript search</span></li>
                <li><strong>Maps List Builder</strong><span>Research to a real saved list</span></li>
              </ul>
            </article>
          </div>
        </section>

        <section class="one-close" id="about" aria-labelledby="one-about-title">
          <div class="one-about reveal">
            <p>About</p>
            <h2 id="one-about-title">I stay with the problem until the whole thing works.</h2>
            <p>I’m an engineer in Cape Town. I like work that crosses product and engineering, where understanding the whole system matters as much as writing the code.</p>
          </div>
          <div class="one-contact reveal">
            <p>Independent work / Argonotics</p>
            <h2>Working on a difficult product or system?</h2>
            <p>Send me what should happen, what happens now, and where it breaks.</p>
            <div class="one-actions">
              <a class="one-button one-button-acid" href="${links.consultEmail}">Email me ${arrow()}</a>
              ${external(links.linkedin, 'LinkedIn', 'one-text-link')}
            </div>
          </div>
          <nav class="one-notes reveal" aria-label="Selected writing">
            <span>Selected notes</span>
            <a href="/writing/human-judgement/">Approval is part of the product ${arrow()}</a>
            <a href="/writing/useful-little-things/">In praise of the useful little thing ${arrow()}</a>
          </nav>
        </section>
      </main>

      <footer class="one-footer">
        <span>© <span data-current-year>2026</span> Yao Weng</span>
        <nav aria-label="Social links">
          ${external(links.linkedin, 'LinkedIn')}
          ${external(links.github, 'GitHub')}
          <a href="${links.email}">Email ${arrow()}</a>
        </nav>
        <span>Cape Town, South Africa</span>
      </footer>
    </div>
  </body>
</html>`;
}

function renderConcept(
  concept: Concept,
  index: number,
  mode: 'proposal' | 'site' = 'proposal',
  photoSrc = `/assets/private-review/${concept.photo}`,
) {
  const isSite = mode === 'site';
  const description = isSite
    ? 'Yao Weng is a founding engineer at MindFront in Cape Town. He builds AI systems, games, integrations, and small tools.'
    : `Design proposal ${concept.number} for Yao Weng’s personal website: ${concept.name}.`;
  const title = isSite
    ? 'Yao Weng — Founding engineer in Cape Town'
    : `${concept.number} ${concept.name} — Yao Weng design lab`;
  const figureCaption = isSite
    ? '<span>Yao Weng</span><span>Cape Town</span>'
    : `<span>${concept.name}</span><span>Proposal ${concept.number}</span>`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="${concept.palette[0]}">
    <meta name="description" content="${description}">
    ${isSite ? `<meta property="og:type" content="website">
    <meta property="og:title" content="Yao Weng — Founding engineer">
    <meta property="og:description" content="AI systems, games, integrations, and small tools.">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Yao Weng — Founding engineer">
    <meta name="twitter:description" content="AI systems, games, integrations, and small tools.">` : '<meta name="robots" content="noindex, nofollow">'}
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    ${isSite ? '<link rel="manifest" href="/site.webmanifest">' : ''}
    <link rel="stylesheet" href="/assets/lab.css">
    <script src="/assets/lab.js" type="module"></script>
    <title>${title}</title>
  </head>
  <body class="concept concept-${concept.slug}${isSite ? ' final-site' : ''}"${isSite ? '' : ` data-concept-index="${index}"`}>
    <a class="skip-link" href="#main">Skip to content</a>
    ${isSite ? '' : reviewBar(concept, index)}
    <div class="concept-shell">
      <header class="concept-nav">
        <a class="concept-brand" href="#top" aria-label="Yao Weng, home"><span>YW</span><strong>Yao Weng</strong></a>
        <button class="menu-toggle" type="button" aria-controls="concept-menu" aria-expanded="false">Menu</button>
        <nav id="concept-menu" aria-label="Primary navigation">${navLinks()}</nav>
        ${external(links.linkedin, 'LinkedIn', 'nav-social')}
      </header>

      <main id="main">
        <section class="concept-hero" id="top" aria-labelledby="hero-title">
          <div class="hero-copy reveal">
            <p class="hero-kicker"><i aria-hidden="true"></i> Founding engineer at MindFront · Cape Town</p>
            <h1 id="hero-title">${concept.headline}</h1>
            <p class="hero-intro">${concept.intro}</p>
            <div class="hero-actions">
              <a class="primary-cta" href="${concept.primaryHref}">${concept.primaryLabel} ${arrow()}</a>
              ${external(links.linkedin, 'LinkedIn', 'secondary-cta')}
            </div>
          </div>
          <figure class="hero-visual reveal">
            <div class="photo-frame">
              <img src="${photoSrc}" alt="${concept.photoAlt}" width="720" height="960" fetchpriority="high">
              <span class="photo-code">YW / CPT / 2026</span>
            </div>
            <figcaption>${figureCaption}</figcaption>
          </figure>
          <div class="hero-side-note reveal"><span>Now</span><p>MindFront, Fingerbox, and a folder full of small tools.</p></div>
        </section>

        <div class="proof-line reveal" aria-label="Areas of practice">
          <span>AI systems</span><i>✦</i><span>Product engineering</span><i>✦</i><span>Game development</span><i>✦</i><span>Research tools</span><i>✦</i><span>Integrations</span>
        </div>

        ${concept.order.map((section) => sectionRenderers[section]()).join('\n')}
      </main>

      <footer class="concept-footer">
        <div><span class="footer-mark">YW</span><p>Yao Weng is an engineer in Cape Town.</p></div>
        <nav aria-label="Social links">
          ${external(links.linkedin, 'LinkedIn')}
          ${external(links.github, 'GitHub')}
          <a href="${links.email}">Email ${arrow()}</a>
        </nav>
        <p>© <span data-current-year>2026</span> Yao Weng · Cape Town</p>
      </footer>
    </div>
  </body>
</html>`;
}

function renderGallery() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#111411">
    <meta name="robots" content="noindex, nofollow">
    <meta name="description" content="Ten private design proposals for Yao Weng’s personal website.">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/assets/lab.css">
    <script src="/assets/lab.js" type="module"></script>
    <title>Website proposals — Yao Weng</title>
  </head>
  <body class="lab-index">
    <a class="skip-link" href="#proposals">Skip to proposals</a>
    <header class="lab-index-header">
      <div>
        <p>Yao Weng / Private design lab / 08 Aug 2026</p>
        <a href="/">Current site ${arrow()}</a>
      </div>
      <span>10 directions<br>1 eventual website</span>
    </header>
    <main id="proposals">
      <section class="lab-index-intro">
        <p class="index-kicker">Round two · substance before decoration</p>
        <h1>Ten different ways<br>to make the same person <em>legible.</em></h1>
        <div>
          <p>Every proposal contains the same expanded body of real work: SynthGrid, Fingerbox, Glean, the tool shelf, three full essays, a visible LinkedIn path, and a concrete Argonotics offer.</p>
          <p>The difference is what each design makes the visitor feel first. Open them at full size. Use ← and → to move between proposals.</p>
        </div>
      </section>
      <section class="proposal-grid" aria-label="Ten design concepts">
        ${concepts.map((concept, index) => `
          <a class="proposal-card proposal-card-${concept.slug}" href="/proposals/${concept.slug}/">
            <div class="proposal-preview">
              <span class="preview-number">${concept.number}</span>
              <strong>${concept.name}</strong>
              <div class="palette" aria-label="Palette">${concept.palette.map((color) => `<i style="--swatch:${color}"></i>`).join('')}</div>
              <p>${concept.mode}</p>
            </div>
            <div class="proposal-copy">
              <span>${index === 0 ? 'Recommended starting point' : concept.mode}</span>
              <h2>${concept.name}</h2>
              <p>${concept.description}</p>
              <small>${concept.strategy}</small>
              <b>Open proposal ${arrow()}</b>
            </div>
          </a>`).join('')}
      </section>
      <section class="lab-review-note">
        <p>How to review</p>
        <h2>Choose the feeling first. We can combine components second.</h2>
        <ol><li>Which one feels most like you?</li><li>Which one would make the right person contact you?</li><li>What should be stolen from another proposal?</li></ol>
      </section>
    </main>
    <footer class="lab-index-footer"><span>Nothing here has been published.</span><a href="mailto:yao.weng25@outlook.com">yao.weng25@outlook.com</a></footer>
  </body>
</html>`;
}

type Article = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  readTime: string;
  photo: string;
  photoAlt: string;
  body: string;
};

const articles: Article[] = [
  {
    slug: 'game-around-the-game',
    title: 'Building the game around the game',
    kicker: 'Field note 01 · Games / product systems',
    description: 'How I connected gameplay problems, playtest evidence, launch work, and the Fingerbox website.',
    readTime: '7 minute read',
    photo: 'suit-wide.webp',
    photoAlt: 'Yao Weng standing beside the water in Cape Town',
    body: `
      <p class="article-lead">While helping with Fingerbox, I kept running into the same problem: development notes, playtest reactions, launch tasks, and creator research lived in different places. A decision in one area quietly changed the others. I built tools to show those links.</p>
      <h2>Start with the player’s question</h2>
      <p>Fingerbox is a coming-soon puzzle game by Agnomen. It is strange, tactile, funny, and deliberately hard to explain without spoiling it. That makes the player’s questions especially important. At each point in the game, what do they think is happening? What are they curious about? What can they try next?</p>
      <p>I mapped those questions alongside the relevant gameplay moments. That gave the team a way to discuss pacing and confusion without falling back on broad comments such as “this section drags.” A playtest reaction could be attached to the moment that caused it, and a proposed fix could be judged against the question it was meant to answer.</p>
      <aside><strong>The practical question:</strong> what is the player trying to understand right now?</aside>
      <h2>A list was not enough</h2>
      <p>The project already had the normal collection of fixes, assets, builds, store work, clips, tests, and outreach. The problem was not a lack of tasks. It was that a list could not show when several tasks depended on the same unresolved gameplay issue, or when one fix would affect the trailer, the store page, and a creator demo.</p>
      <p>I built a connected view of gameplay moments, questions, evidence, dependencies, and next actions. It is still a planning tool, but the links matter more than the columns. The team can see why a task exists and what else changes if it moves.</p>
      <h2>Research has to change a decision</h2>
      <p>Playtests, creator research, comparable games, and team instinct answer different questions. I kept the source next to the conclusion and recorded whether something was observed, inferred, or still unknown. That makes it easier to challenge a weak assumption without reopening every earlier conversation.</p>
      <p>I also tried to give each research note somewhere to go. It should change a priority, support a specific choice, or remain marked as background. If it does none of those things, it does not need to occupy the team’s attention.</p>
      <h2>The website should feel like Fingerbox</h2>
      <p>A normal game landing page would describe Fingerbox from the outside. We instead built a site that behaves like recovered material from inside the game: an archive, an apparatus assessment, and a case that can be passed to somebody else. It still points people to Steam, but it gives them something to do first.</p>
      <p>The site stores reports in the visitor’s browser. Shared case links carry limited state in the URL without putting names into server logs. That privacy choice is practical, and it also suits the fiction better than an account system would.</p>
      <h2>Keep the extra system small</h2>
      <p>A small game team does not need more administration. The point of this work is to reduce repeated explanation and make the next decision easier. If maintaining the map takes longer than the discussion it replaces, the map has failed.</p>
      <p>The useful version is modest: connect the game’s important moments to evidence and work, keep the reasons visible, and stop before the tool becomes a second project.</p>`,
  },
  {
    slug: 'human-judgement',
    title: 'Approval is part of the product',
    kicker: 'Field note 02 · AI systems / product',
    description: 'What an approval screen needs to show before AI changes a real system.',
    readTime: '5 minute read',
    photo: 'portrait.webp',
    photoAlt: 'Portrait of Yao Weng in a blue suit',
    body: `
      <p class="article-lead">If an AI system can change a customer record, send a message, or place an order, “Approve” cannot be a button beneath a vague summary. The person clicking it needs enough information to make a real decision.</p>
      <h2>Somebody still owns the outcome</h2>
      <p>When a model acts, responsibility does not move into the model. A person or organisation still answers for the purchase, the changed record, the customer message, or the operational decision. Hiding that fact behind fluent text does not make the system autonomous. It makes the responsibility harder to locate.</p>
      <p>At MindFront, I work on SynthGrid across the platform, integrations, interface, approval flows, and deployment. We build clearances, autonomy controls, and records of what the system did. Those features determine who can take an action, what requires confirmation, and how the team can investigate a mistake.</p>
      <h2>An approval needs context</h2>
      <p>A weak approval screen shows a generated paragraph and two buttons. A useful one shows the proposed action, the affected system, the important inputs, what will change, and whether that change can be undone. If the model is uncertain or the source data conflicts, that belongs on the same screen.</p>
      <p>The amount of friction should match the action. Reading a document is not the same as sending a payment. Drafting is not publishing. Adding a reversible tag is not deleting a record. Treating every action alike either interrupts people constantly or removes confirmation exactly where it matters.</p>
      <aside><strong>A useful check:</strong> could the person explain what they approved, using only what the interface showed them?</aside>
      <h2>Show where the answer came from</h2>
      <p>A confident answer is not evidence. The product should keep the sources, transformations, tool calls, and earlier approvals that produced it. The immediate screen does not need to display a full audit log, but it should make the relevant evidence visible and provide a path to the rest.</p>
      <p>This is both an infrastructure and an interface problem. Storing provenance is not enough if the person making the decision cannot read it. The interface has to compress the record without rewriting it: show what matters now, distinguish fact from inference, and let the user inspect the original material.</p>
      <h2>Put judgement throughout the workflow</h2>
      <p>Approval is not always one final gate. People set the goal, choose data, grant permissions, handle exceptions, and decide what counts as complete. A good product puts the right question at each of those points instead of waiting until the end and asking for a blanket yes.</p>
      <p>The measure is not how many steps the model completes without interruption. It is whether the whole workflow becomes easier to understand and safer to operate: less repetitive work, clearer decisions, useful records, and a person who can still say no.</p>`,
  },
  {
    slug: 'useful-little-things',
    title: 'In praise of the useful little thing',
    kicker: 'Field note 03 · Tools / local-first software',
    description: 'Why I keep personal tools local, narrow, and easy to inspect.',
    readTime: '5 minute read',
    photo: 'studio.webp',
    photoAlt: 'Casual portrait of Yao Weng wearing sunglasses',
    body: `
      <p class="article-lead">Most of my personal tools start with the same thought: I should not have to do this by hand again. The useful ones solve that job and stop there.</p>
      <h2>Start close to the annoyance</h2>
      <p>My tool shelf includes a way to search Apple Voice Memo transcripts, a pipeline that turns place research into a real Maps list, a typed interface for a stubborn marketplace, local-first social research, and an Apple Music CLI that turns a list of songs into a playlist.</p>
      <p>None began as a market category. Each began with a sentence like “I should not have to do this by hand again.” That proximity is useful. The user, failure mode, source data, and definition of done are already present.</p>
      <h2>Local-first is often the simpler promise</h2>
      <p>If the source and destination both live on the machine, a cloud service can be architectural vanity. Keeping transcripts and research artifacts on disk reduces moving parts, recurring cost, and the number of organisations invited into private material.</p>
      <p>Local does not mean isolated. A tool can still retrieve a public URL, talk to a service the user chose, or produce files for another system. It means the durable state belongs somewhere the user can see, back up, inspect, and remove.</p>
      <aside><strong>My preferred output format:</strong> an ordinary file with a boring name in a folder the user chose.</aside>
      <h2>A CLI can be a humane interface</h2>
      <p>A command-line tool is not automatically austere. It can have clear verbs, useful defaults, readable errors, previews before mutation, and output that composes with the rest of a workflow. For repeated expert work, those qualities often beat a graphical interface with more chrome and less memory.</p>
      <p>The Apple Music tool is a good example. The job is not “manage music through a terminal.” The job is to preserve the spark of a playlist idea while removing repetitive matching, ordering, and data entry. The command line is simply the shortest reliable bridge.</p>
      <h2>Stop when the loop is whole</h2>
      <p>Small software tends to get worse when it starts anticipating imaginary scale. Accounts appear. A database replaces a file. Configuration becomes a product. The maintenance surface expands faster than the usefulness.</p>
      <p>The goal is not minimal code. It is a complete job with a small surface: get the right input, make the transformation inspectable, handle the likely failures, deliver the result, and stop. Once the whole job works, leave it alone.</p>`,
  },
];

function renderArticleStructuredData(article: Article) {
  const articleUrl = `${canonicalOrigin}/writing/${article.slug}/`;
  return jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        url: articleUrl,
        mainEntityOfPage: articleUrl,
        headline: article.title,
        description: article.description,
        image: {
          '@type': 'ImageObject',
          url: socialImage,
          width: 1200,
          height: 630,
        },
        datePublished: sitePublishedAt,
        dateModified: siteModifiedAt,
        inLanguage: 'en-ZA',
        author: {
          '@type': 'Person',
          '@id': `${canonicalOrigin}/#yao-weng`,
          name: 'Yao Weng',
          url: `${canonicalOrigin}/`,
        },
        isPartOf: { '@id': `${canonicalOrigin}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Yao Weng',
            item: `${canonicalOrigin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: article.title,
          },
        ],
      },
    ],
  });
}

function renderSitemap() {
  const lastModified = siteModifiedAt.slice(0, 10);
  const urls = [
    `${canonicalOrigin}/`,
    ...articles.map((article) => `${canonicalOrigin}/writing/${article.slug}/`),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url}</loc>
    <lastmod>${lastModified}</lastmod>
  </url>`).join('\n')}
</urlset>
`;
}

function renderArticle(article: Article) {
  const related = articles.filter((item) => item.slug !== article.slug);
  const articleUrl = `${canonicalOrigin}/writing/${article.slug}/`;
  return `<!doctype html>
<html lang="en-ZA">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#eeeae0">
    <meta name="description" content="${article.description}">
    <meta name="author" content="Yao Weng">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Yao Weng">
    <meta property="og:locale" content="en_ZA">
    <meta property="og:title" content="${article.title} | Yao Weng">
    <meta property="og:description" content="${article.description}">
    <meta property="og:url" content="${articleUrl}">
    <meta property="og:image" content="${socialImage}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Portrait of Yao Weng in a blue suit on a warm editorial background">
    <meta property="article:published_time" content="${sitePublishedAt}">
    <meta property="article:modified_time" content="${siteModifiedAt}">
    <meta property="article:author" content="${canonicalOrigin}/">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${article.title} | Yao Weng">
    <meta name="twitter:description" content="${article.description}">
    <meta name="twitter:image" content="${socialImage}">
    <meta name="twitter:image:alt" content="Portrait of Yao Weng in a blue suit on a warm editorial background">
    <link rel="canonical" href="${articleUrl}">
    <link rel="author" href="${canonicalOrigin}/">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="/assets/lab.css">
    <script src="/assets/lab.js" type="module"></script>
    ${renderArticleStructuredData(article)}
    <title>${article.title} | Yao Weng</title>
  </head>
  <body class="article-page">
    <a class="skip-link" href="#article">Skip to article</a>
    <header class="article-nav">
      <a href="/">← Back home</a>
      <a class="concept-brand" href="/"><span>YW</span><strong>Yao Weng</strong></a>
      ${external(links.linkedin, 'LinkedIn')}
    </header>
    <main id="article">
      <header class="article-header">
        <div>
          <p>${article.kicker}</p>
          <h1>${article.title}</h1>
          <p class="article-description">${article.description}</p>
          <span><time datetime="2026-08-09">9 August 2026</time> · ${article.readTime} · Yao Weng</span>
        </div>
        <figure><img src="/assets/portrait.webp" alt="Portrait of Yao Weng in a blue suit" width="720" height="540"><figcaption>Cape Town / 2026</figcaption></figure>
      </header>
      <article class="article-body">${article.body}</article>
      <aside class="article-cta">
        <p>Have a product or system problem that is hard to pin down?</p>
        <h2>Send me the current version.</h2>
        <a class="primary-cta" href="${links.consultEmail}">Email me ${arrow()}</a>
      </aside>
      <nav class="related-writing" aria-label="More writing">
        <p>Continue reading</p>
        ${related.map((item) => `<a href="/writing/${item.slug}/"><span>${item.kicker.split(' · ')[0]}</span><strong>${item.title}</strong>${arrow()}</a>`).join('')}
      </nav>
    </main>
    <footer class="article-footer"><span>© <span data-current-year>2026</span> Yao Weng</span><a href="${links.email}">Email ${arrow()}</a></footer>
  </body>
</html>`;
}

export async function generateLab(outputDir: string) {
  await Bun.write(`${outputDir}/index.html`, renderHomepage());
  await Bun.write(`${outputDir}/sitemap.xml`, renderSitemap());
  await $`mkdir -p ${outputDir}/proposals`.quiet();
  await Bun.write(`${outputDir}/proposals/index.html`, renderGallery());

  for (const [index, concept] of concepts.entries()) {
    const directory = `${outputDir}/proposals/${concept.slug}`;
    const privatePhotoSrc = `/assets/private-review/${concept.photo}`;
    const photoSrc = await Bun.file(`${outputDir}${privatePhotoSrc}`).exists()
      ? privatePhotoSrc
      : '/assets/portrait.webp';
    await $`mkdir -p ${directory}`.quiet();
    await Bun.write(`${directory}/index.html`, renderConcept(concept, index, 'proposal', photoSrc));
  }

  for (const article of articles) {
    const directory = `${outputDir}/writing/${article.slug}`;
    await $`mkdir -p ${directory}`.quiet();
    await Bun.write(`${directory}/index.html`, renderArticle(article));
  }
}
