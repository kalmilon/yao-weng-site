import { build } from './build';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const outputDir = await build();
const requestedPort = Number.parseInt(process.env.PORT || '4173', 10);
const port = Number.isFinite(requestedPort) ? requestedPort : 4173;

async function resolveRequest(url = '/') {
  const pathname = decodeURIComponent(new URL(url).pathname);
  const relativePath = pathname.replace(/^\/+/, '');
  if (relativePath.split('/').includes('..')) return null;

  const candidate = `${outputDir}/${relativePath || 'index.html'}`;
  if (await Bun.file(candidate).exists()) return candidate;

  const nestedIndex = `${candidate.replace(/\/$/, '')}/index.html`;
  if (await Bun.file(nestedIndex).exists()) return nestedIndex;

  return `${outputDir}/404.html`;
}

const server = Bun.serve({
  hostname: '127.0.0.1',
  port,
  async fetch(request) {
    const filePath = await resolveRequest(request.url).catch(() => null);
    if (!filePath) return new Response('Bad request', { status: 400 });

    const requestedPath = new URL(request.url).pathname;
    const isNotFound = filePath.endsWith('/404.html') && requestedPath !== '/404.html';
    const file = Bun.file(filePath);

    return new Response(request.method === 'HEAD' ? null : file, {
      status: isNotFound ? 404 : 200,
      headers: {
        'Cache-Control': 'no-store',
        'Content-Type': file.type || 'application/octet-stream',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
  error(error) {
    console.error(error);
    return new Response('Internal server error', { status: 500 });
  },
});

console.log(`Previewing ${outputDir.slice(root.length + 1)}/ at ${server.url}`);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.stop();
    process.exit(0);
  });
}
