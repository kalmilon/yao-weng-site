import { build } from './build';

type SiteFile = {
  absolutePath: string;
  relativePath: string;
};

type BunnyStorage = {
  endpoint: string;
  password: string;
  zone: string;
};

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const outputDir = `${root}/dist`;
const dryRun = Bun.argv.includes('--dry-run');
const concurrency = 6;
const indexNowKey = '554c3d74924b4cea86066a08cf075b06';
const indexNowKeyFile = `${indexNowKey}.txt`;

const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.xml', 'application/xml; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
]);

async function collectFiles(directory: string, base = directory): Promise<SiteFile[]> {
  const files: SiteFile[] = [];
  const glob = new Bun.Glob('**/*');

  for await (const relativePath of glob.scan({ cwd: base, onlyFiles: true })) {
    files.push({ absolutePath: `${base}/${relativePath}`, relativePath });
  }

  return files.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
}

function extension(filePath: string) {
  const fileName = filePath.split('/').at(-1) || '';
  const dot = fileName.lastIndexOf('.');
  return dot >= 0 ? fileName.slice(dot).toLowerCase() : '';
}

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function normalizedEndpoint(value: string) {
  const endpoint = value.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (!/^[a-z0-9.-]+(?::\d+)?$/i.test(endpoint)) {
    throw new Error('BUNNY_STORAGE_ENDPOINT must be a hostname such as jh.storage.bunnycdn.com');
  }
  return endpoint;
}

function storageUrl(endpoint: string, zone: string, relativePath: string) {
  const encodedPath = relativePath.split('/').map(encodeURIComponent).join('/');
  return `https://${endpoint}/${encodeURIComponent(zone)}/${encodedPath}`;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

async function requestWithRetry(url: string, options: RequestInit, label: string) {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;

      const detail = (await response.text()).slice(0, 300);
      lastError = new Error(`${label} failed (${response.status})${detail ? `: ${detail}` : ''}`);
      if (response.status !== 429 && response.status < 500) break;
    } catch (error) {
      lastError = new Error(`${label} failed: ${error instanceof Error ? error.message : error}`);
    }

    if (attempt < 4) await Bun.sleep(attempt * 750);
  }

  throw lastError ?? new Error(`${label} failed`);
}

async function runPool<T>(items: T[], worker: (item: T) => Promise<void>) {
  let next = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next];
      next += 1;
      await worker(item);
    }
  });
  await Promise.all(workers);
}

async function upload(files: SiteFile[], config: BunnyStorage) {
  let uploadedBytes = 0;
  let uploadedFiles = 0;

  await runPool(files, async (file) => {
    const body = await Bun.file(file.absolutePath).arrayBuffer();
    const checksum = new Bun.CryptoHasher('sha256').update(body).digest('hex').toUpperCase();
    const url = storageUrl(config.endpoint, config.zone, file.relativePath);

    await requestWithRetry(
      url,
      {
        method: 'PUT',
        headers: {
          AccessKey: config.password,
          Checksum: checksum,
          'Content-Type': contentTypes.get(extension(file.relativePath)) || 'application/octet-stream',
        },
        body,
      },
      `Upload ${file.relativePath}`,
    );

    uploadedBytes += body.byteLength;
    uploadedFiles += 1;
    console.log(`  ✓ ${file.relativePath} (${formatBytes(body.byteLength)})`);
  });

  return { uploadedBytes, uploadedFiles };
}

async function purgeCache(pullZoneId: string, apiKey: string) {
  await requestWithRetry(
    `https://api.bunny.net/pullzone/${encodeURIComponent(pullZoneId)}/purgeCache`,
    { method: 'POST', headers: { AccessKey: apiKey } },
    'CDN cache purge',
  );
}

async function verifyCdn(rawUrl: string) {
  const cdnUrl = new URL(rawUrl);
  if (cdnUrl.protocol !== 'https:') throw new Error('BUNNY_CDN_URL must use HTTPS');

  let lastError: Error | undefined;
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      const response = await fetch(cdnUrl, {
        headers: { 'Cache-Control': 'no-cache' },
        redirect: 'follow',
      });
      if (response.ok) return response;
      lastError = new Error(`CDN check returned HTTP ${response.status}`);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }

    if (attempt < 5) await Bun.sleep(attempt * 1000);
  }
  throw new Error(`CDN verification failed: ${lastError?.message ?? 'unknown error'}`);
}

async function notifyIndexNow(rawUrl: string) {
  const siteUrl = new URL(rawUrl);
  if (siteUrl.hostname !== 'yaoweng.me') {
    console.log(`IndexNow skipped for non-canonical host ${siteUrl.hostname}.`);
    return;
  }

  const sitemap = await Bun.file(`${outputDir}/sitemap.xml`).text();
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (urlList.length === 0) throw new Error('The sitemap contains no canonical URLs.');

  await requestWithRetry(
    'https://api.indexnow.org/indexnow',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: siteUrl.hostname,
        key: indexNowKey,
        keyLocation: `${siteUrl.origin}/${indexNowKeyFile}`,
        urlList,
      }),
    },
    'IndexNow submission',
  );

  console.log(`Submitted ${urlList.length} canonical URL(s) to IndexNow.`);
}

async function main() {
  await build();
  const buildFiles = await collectFiles(outputDir);
  const excludedFiles = buildFiles.filter((file) =>
    file.relativePath.startsWith('assets/private-review/') ||
    file.relativePath.startsWith('proposals/'),
  );
  const files = buildFiles.filter((file) => !excludedFiles.includes(file));
  const totalBytes = files.reduce((sum, file) => sum + Bun.file(file.absolutePath).size, 0);

  for (const file of files.filter((item) => item.relativePath.endsWith('.html'))) {
    const html = await Bun.file(file.absolutePath).text();
    if (html.includes('/assets/private-review/') || html.includes('/proposals/')) {
      throw new Error(`Production page ${file.relativePath} links to private review material.`);
    }
  }

  console.log(`${dryRun ? 'Dry run' : 'Deploying'}: ${files.length} files (${formatBytes(totalBytes)})`);
  console.log(`Excluded ${excludedFiles.length} private review file(s) from the production upload.`);

  if (dryRun) {
    files.forEach((file) => console.log(`  • ${file.relativePath}`));
    console.log('Dry run complete; no network requests were made.');
    return;
  }

  const config = {
    endpoint: normalizedEndpoint(process.env.BUNNY_STORAGE_ENDPOINT || 'storage.bunnycdn.com'),
    password: required('BUNNY_STORAGE_PASSWORD'),
    zone: required('BUNNY_STORAGE_ZONE'),
  };

  const result = await upload(files, config);
  console.log(`Uploaded ${result.uploadedFiles} files (${formatBytes(result.uploadedBytes)}).`);

  const pullZoneId = process.env.BUNNY_PULL_ZONE_ID?.trim();
  const apiKey = process.env.BUNNY_API_KEY?.trim();
  if (pullZoneId && apiKey) {
    await purgeCache(pullZoneId, apiKey);
    console.log('Purged the Bunny Pull Zone cache.');
  } else {
    console.log('Cache purge skipped (BUNNY_PULL_ZONE_ID and BUNNY_API_KEY are optional).');
  }

  const cdnUrl = process.env.BUNNY_CDN_URL?.trim();
  if (cdnUrl) {
    const response = await verifyCdn(cdnUrl);
    console.log(`Verified ${new URL(cdnUrl).origin} (HTTP ${response.status}).`);

    try {
      await notifyIndexNow(cdnUrl);
    } catch (error) {
      console.warn(`IndexNow notification skipped after deployment: ${error instanceof Error ? error.message : error}`);
    }
  }
}

try {
  await main();
} catch (error) {
  console.error(`Deployment stopped: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
