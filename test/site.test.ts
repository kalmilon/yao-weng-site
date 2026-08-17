import { expect, test } from 'bun:test';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const outputDir = `${root}/dist`;

async function allFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  const glob = new Bun.Glob('**/*');
  for await (const relativePath of glob.scan({ cwd: directory, onlyFiles: true })) {
    files.push(`${directory}/${relativePath}`);
  }
  return files;
}

function fileName(filePath: string) {
  return filePath.split('/').at(-1) || filePath;
}

test('build contains the required static-site files', async () => {
  for (const relativePath of [
    'index.html',
    '404.html',
    'assets/styles.css',
    'assets/main.js',
    'badge-lab/index.html',
    'badge-lab/nav.js',
    '554c3d74924b4cea86066a08cf075b06.txt',
    'favicon.svg',
    'robots.txt',
    'site.webmanifest',
    'sitemap.xml',
  ]) {
    const file = Bun.file(`${outputDir}/${relativePath}`);
    expect(await file.exists(), `${relativePath} should be a file`).toBe(true);
    expect(file.size, `${relativePath} should not be empty`).toBeGreaterThan(0);
  }

  expect(await Bun.file(`${outputDir}/assets/portrait.webp`).exists()).toBe(false);
  expect(await Bun.file(`${outputDir}/assets/social-card.jpg`).exists()).toBe(false);
});

test('local asset references resolve inside the build', async () => {
  const htmlFiles = (await allFiles(outputDir)).filter((file) => file.endsWith('.html'));

  for (const htmlFile of htmlFiles) {
    const html = await Bun.file(htmlFile).text();
    const references = [...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map((match) => match[1]);

    for (const reference of references) {
      const cleanPath = reference.split(/[?#]/)[0];
      if (cleanPath === '/') continue;
      const relativePath = cleanPath.replace(/^\//, '');
      const localPath = cleanPath.endsWith('/')
        ? `${outputDir}/${relativePath}index.html`
        : `${outputDir}/${relativePath}`;
      expect(
        await Bun.file(localPath).exists(),
        `${reference} in ${fileName(htmlFile)} does not resolve`,
      ).toBeTruthy();
    }
  }
});

test('page anchors and external-link safety are valid', async () => {
  const htmlFiles = (await allFiles(outputDir)).filter((file) => file.endsWith('.html'));

  for (const htmlFile of htmlFiles) {
    const html = await Bun.file(htmlFile).text();
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);

    for (const anchor of anchors) {
      expect(ids.has(anchor), `Missing target for #${anchor} in ${fileName(htmlFile)}`).toBe(true);
    }

    const externalAnchors = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
    for (const anchor of externalAnchors) {
      expect(anchor, `External link is missing noopener: ${anchor}`).toMatch(/\brel="[^"]*\bnoopener\b[^"]*"/);
    }

    expect(html).toMatch(/<html lang="en(?:-[A-Z]{2})?"/);
    expect(html).toMatch(/<main(?:\s|>)/);
    expect(html).toMatch(/<h1[^>]*>/);
  }
});

test('manifest is valid and build remains lightweight', async () => {
  const manifest = JSON.parse(await Bun.file(`${outputDir}/site.webmanifest`).text());
  expect(manifest.name).toBe('Yao Weng');
  expect(manifest.start_url).toBe('/');

  const files = await allFiles(outputDir);
  const sizes = files.map((file) => Bun.file(file).size);
  const totalBytes = sizes.reduce((sum, size) => sum + size, 0);
  expect(totalBytes, `Build is ${totalBytes} bytes; expected less than 3 MiB`).toBeLessThan(3 * 1024 * 1024);
});

test('design lab contains ten proposals and three complete essays', async () => {
  const proposalIndex = await Bun.file(`${outputDir}/proposals/index.html`).text();
  const proposalLinks = [...proposalIndex.matchAll(/href="\/proposals\/([^/]+)\/"/g)];
  expect(new Set(proposalLinks.map((match) => match[1])).size).toBe(10);

  for (const slug of ['game-around-the-game', 'human-judgement', 'useful-little-things']) {
    const article = Bun.file(`${outputDir}/writing/${slug}/index.html`);
    expect(await article.exists(), `${slug} article should exist`).toBe(true);
    expect((await article.text()).split(/\s+/).length).toBeGreaterThan(450);
  }
});

test('badge lab contains 21 private, image-free coded mockups', async () => {
  const gallery = await Bun.file(`${outputDir}/badge-lab/index.html`).text();
  const slugs = [...gallery.matchAll(/href="\/badge-lab\/([^/]+)\/"/g)].map((match) => match[1]);
  const uniqueSlugs = [...new Set(slugs)];

  expect(uniqueSlugs).toHaveLength(21);
  expect(gallery).toContain('name="robots" content="noindex, nofollow"');

  for (const [index, slug] of uniqueSlugs.entries()) {
    const mockup = Bun.file(`${outputDir}/badge-lab/${slug}/index.html`);
    expect(await mockup.exists(), `${slug} mockup should exist`).toBe(true);
    const html = await mockup.text();
    expect(html).toContain('name="robots" content="noindex, nofollow"');
    expect(html).toContain(`data-badge-index="${index + 1}"`);
    expect(html).toContain('src="/badge-lab/nav.js"');
    expect(html).not.toContain('<img');
  }
});

test('the compact Signal Editorial page is the production homepage', async () => {
  const html = await Bun.file(`${outputDir}/index.html`).text();
  expect(html).toContain('class="one-page"');
  expect(html).toContain('I build software <em>from the core system to the screen.</em>');
  expect(html).toContain('Most of my time goes into SynthGrid');
  expect(html.indexOf('class="one-project one-synth')).toBeLessThan(html.indexOf('class="one-project one-fingerbox'));
  expect(html).toContain('<li>Core platform</li>');
  expect(html).toContain('<li>Operations</li>');
  expect(html).toContain('<link rel="canonical" href="https://yaoweng.me/">');
  expect(html).toContain('class="one-identity reveal"');
  expect(html).not.toContain('/assets/private-review/');
  expect(html).not.toContain('class="review-bar"');
  expect(html).not.toContain('Private design lab');
  expect(html).not.toContain('name="robots" content="noindex');
});

function structuredData(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((match) => {
      const value = JSON.parse(match[1]);
      return Array.isArray(value['@graph']) ? value['@graph'] : [value];
    });
}

test('homepage exposes complete identity and sharing metadata', async () => {
  const html = await Bun.file(`${outputDir}/index.html`).text();
  const graph = structuredData(html);
  const website = graph.find((item) => item['@type'] === 'WebSite');
  const profile = graph.find((item) => item['@type'] === 'ProfilePage');
  const person = profile?.mainEntity;

  expect(html).toContain('<title>Yao Weng — Founding Engineer &amp; AI Systems Builder</title>');
  expect(html).toContain('name="robots" content="index, follow, max-image-preview:large');
  expect(html).toContain('property="og:site_name" content="Yao Weng"');
  expect(html).toContain('name="twitter:card" content="summary"');
  expect(html).not.toContain('property="og:image"');
  expect(html).not.toContain('name="twitter:image"');
  expect(html).not.toContain('<img');
  expect(html).not.toContain('name="keywords"');

  expect(website?.name).toBe('Yao Weng');
  expect(website?.url).toBe('https://yaoweng.me/');
  expect(profile?.url).toBe('https://yaoweng.me/');
  expect(person?.['@type']).toBe('Person');
  expect(person?.name).toBe('Yao Weng');
  expect(person?.worksFor?.name).toBe('MindFront');
  expect(person?.sameAs).toContain('https://za.linkedin.com/in/yao-weng-0089a4294');
  expect(person?.sameAs).toContain('https://github.com/kalmilon');
  expect(person?.image).toBeUndefined();
  expect(profile?.primaryImageOfPage).toBeUndefined();
});

test('sitemap and crawler policy expose only canonical public pages', async () => {
  const sitemap = await Bun.file(`${outputDir}/sitemap.xml`).text();
  const robots = await Bun.file(`${outputDir}/robots.txt`).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

  expect(urls).toEqual([
    'https://yaoweng.me/',
    'https://yaoweng.me/writing/game-around-the-game/',
    'https://yaoweng.me/writing/human-judgement/',
    'https://yaoweng.me/writing/useful-little-things/',
  ]);
  expect(new Set(urls).size).toBe(urls.length);
  expect(sitemap).not.toContain('www.yaoweng.me');
  expect(sitemap).not.toContain('/proposals/');
  expect(sitemap).not.toContain('/badge-lab/');
  expect(robots).toContain('Disallow: /proposals/');
  expect(robots).toContain('Disallow: /badge-lab/');
  expect(robots).toContain('Sitemap: https://yaoweng.me/sitemap.xml');
});

test('essays expose article and breadcrumb structured data', async () => {
  for (const slug of ['game-around-the-game', 'human-judgement', 'useful-little-things']) {
    const articleUrl = `https://yaoweng.me/writing/${slug}/`;
    const html = await Bun.file(`${outputDir}/writing/${slug}/index.html`).text();
    const graph = structuredData(html);
    const article = graph.find((item) => item['@type'] === 'BlogPosting');
    const breadcrumbs = graph.find((item) => item['@type'] === 'BreadcrumbList');

    expect(html).toContain('<meta property="og:type" content="article">');
    expect(html).toContain(`<link rel="canonical" href="${articleUrl}">`);
    expect(html).toContain('<meta name="twitter:card" content="summary">');
    expect(html).toContain('<time datetime="2026-08-09">9 August 2026</time>');
    expect(html).not.toContain('name="keywords"');
    expect(html).not.toContain('property="og:image"');
    expect(html).not.toContain('name="twitter:image"');
    expect(html).not.toContain('<img');
    expect(article?.url).toBe(articleUrl);
    expect(article?.author?.name).toBe('Yao Weng');
    expect(article?.image).toBeUndefined();
    expect(breadcrumbs?.itemListElement).toHaveLength(2);
  }
});
