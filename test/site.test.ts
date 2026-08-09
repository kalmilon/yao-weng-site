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
    'favicon.svg',
    'robots.txt',
    'site.webmanifest',
  ]) {
    const file = Bun.file(`${outputDir}/${relativePath}`);
    expect(await file.exists(), `${relativePath} should be a file`).toBe(true);
    expect(file.size, `${relativePath} should not be empty`).toBeGreaterThan(0);
  }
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

    expect(html).toMatch(/<html lang="en"/);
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

test('the compact Signal Editorial page is the production homepage', async () => {
  const html = await Bun.file(`${outputDir}/index.html`).text();
  expect(html).toContain('class="one-page"');
  expect(html).toContain('I build software <em>from the core system to the screen.</em>');
  expect(html).toContain('Most of my time goes into SynthGrid');
  expect(html.indexOf('class="one-project one-synth')).toBeLessThan(html.indexOf('class="one-project one-fingerbox'));
  expect(html).toContain('<li>Core platform</li>');
  expect(html).toContain('<li>Operations</li>');
  expect(html).toContain('<link rel="canonical" href="https://yaoweng.me/">');
  expect(html).toContain('src="/assets/portrait.webp"');
  expect(html).not.toContain('/assets/private-review/');
  expect(html).not.toContain('class="review-bar"');
  expect(html).not.toContain('Private design lab');
  expect(html).not.toContain('name="robots" content="noindex');
});
