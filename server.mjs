// Zero-dependency static file server for the local prototype.
// Serves ONLY the explicit public files listed in PUBLIC_FILES, on 127.0.0.1.
// Everything else in the folder (dotfiles, .freebuff, tests, README, package files,
// server code, unknown paths) is denied or not found. No outbound network calls.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const HOST = '127.0.0.1';
const DEFAULT_PORT = 4173;

// Explicit public asset list. Add an image here before serving it.
export const PUBLIC_FILES = new Map([
  ['/', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8' }],
  ['/styles.css', { file: 'styles.css', type: 'text/css; charset=utf-8' }],
  ['/app.js', { file: 'app.js', type: 'text/javascript; charset=utf-8' }],
  ['/docs/cover.png', { file: 'docs/cover.png', type: 'image/png' }],
  ['/docs/cover-phone.png', { file: 'docs/cover-phone.png', type: 'image/png' }],
]);

const STATUS_TEXT = {
  400: 'Bad request',
  403: 'Forbidden',
  404: 'Not found',
};

/**
 * Decides what to do with a raw request path (no query string).
 * Returns { status: 200, entry } or { status: 400 | 403 | 404 }.
 * - Dotfiles and dot-directories (for example .freebuff, .gitignore, .env) -> 403.
 * - Traversal segments (.. or .), backslashes and null bytes -> 403.
 * - Any path that is not in PUBLIC_FILES -> 404. There is no directory listing.
 */
export function classifyPath(rawPathname) {
  if (typeof rawPathname !== 'string' || rawPathname.length === 0 || !rawPathname.startsWith('/')) {
    return { status: 400 };
  }
  if (rawPathname.length > 512) return { status: 400 };

  let pathname;
  try {
    pathname = decodeURIComponent(rawPathname);
  } catch {
    return { status: 400 };
  }
  if (pathname.includes('\0') || pathname.includes('\\')) return { status: 403 };
  if (!pathname.startsWith('/')) return { status: 400 };

  for (const segment of pathname.split('/')) {
    if (segment === '.' || segment === '..') return { status: 403 };
    if (segment.startsWith('.')) return { status: 403 };
  }

  const entry = PUBLIC_FILES.get(pathname);
  if (!entry) return { status: 404 };
  return { status: 200, entry };
}

function sendText(res, status, text, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  res.end(text);
}

export function createStaticServer() {
  return createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendText(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
      return;
    }

    // Use the raw request path. Do not let URL parsing normalize ".." away.
    const rawUrl = typeof req.url === 'string' ? req.url : '';
    const rawPathname = rawUrl.split('?')[0].split('#')[0];
    const verdict = classifyPath(rawPathname);

    if (verdict.status !== 200) {
      sendText(res, verdict.status, STATUS_TEXT[verdict.status] ?? 'Request denied');
      return;
    }

    const filePath = resolve(ROOT, verdict.entry.file);
    if (!filePath.startsWith(ROOT + sep)) {
      sendText(res, 403, 'Forbidden');
      return;
    }

    try {
      const body = await readFile(filePath);
      res.writeHead(200, {
        'Content-Type': verdict.entry.type,
        'Content-Length': body.length,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch (error) {
      if (error && (error.code === 'ENOENT' || error.code === 'ENOTDIR')) {
        sendText(res, 404, 'Not found');
        return;
      }
      sendText(res, 500, 'Server error');
    }
  });
}

function startFromCli() {
  const portArg = process.argv.find((arg) => arg.startsWith('--port='));
  const requested = portArg ? Number(portArg.split('=')[1]) : DEFAULT_PORT;
  const port = Number.isInteger(requested) && requested >= 0 && requested <= 65535 ? requested : DEFAULT_PORT;
  const server = createStaticServer();

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Try another port: npm start -- --port=8080`);
    } else {
      console.error('Server error:', error.message);
    }
    process.exit(1);
  });

  server.listen(port, HOST, () => {
    const address = server.address();
    console.log(`Unofficial Job Tracker prototype: http://${HOST}:${address.port}`);
    console.log(`Public files: ${[...PUBLIC_FILES.keys()].join(', ')}`);
    console.log('Press Ctrl+C to stop.');
  });
}

const isMain = Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) startFromCli();
