// Tests for the local static server: explicit public assets only.
// Allowed paths are served; dotfiles (.freebuff, .gitignore), traversal and
// every non-public file in the project folder are denied.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { request as httpRequest } from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLIC_FILES, classifyPath } from '../server.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function startServer() {
  return new Promise((resolveServer, reject) => {
    const child = spawn(process.execPath, ['server.mjs', '--port=0'], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error('Server did not start in time'));
    }, 8000);
    child.stdout.on('data', (chunk) => {
      output += String(chunk);
      const match = output.match(/http:\/\/127\.0\.0\.1:(\d+)/);
      if (match) {
        clearTimeout(timer);
        resolveServer({ child, port: Number(match[1]) });
      }
    });
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Server exited before it was ready (code ${code})`));
    });
  });
}

// Sends rawPath exactly as written, without URL normalization.
function rawRequest(port, rawPath, method = 'GET') {
  return new Promise((resolveResponse, reject) => {
    const req = httpRequest({ host: '127.0.0.1', port, path: rawPath, method }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolveResponse({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('public asset list is explicit and small', () => {
  assert.deepEqual([...PUBLIC_FILES.keys()], [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/docs/cover.png',
    '/docs/cover-phone.png',
  ]);
  for (const entry of PUBLIC_FILES.values()) {
    assert.equal(entry.file.includes('..'), false);
    assert.equal(entry.file.startsWith('.'), false);
  }
});

test('classifyPath allows public assets and rejects dotfiles, traversal and private files', () => {
  for (const path of ['/', '/index.html', '/styles.css', '/app.js', '/docs/cover.png', '/docs/cover-phone.png']) {
    assert.equal(classifyPath(path).status, 200, path);
  }
  // Dotfiles and hidden folders -> 403
  for (const path of ['/.freebuff', '/.freebuff/project-id', '/.freebuff/.gitignore', '/.gitignore', '/.env', '/.DS_Store', '/index.html/.hidden', '/docs/.secret.png']) {
    assert.equal(classifyPath(path).status, 403, path);
  }
  // Traversal and odd encodings -> 403
  for (const path of ['/../server.mjs', '/..%2fserver.mjs', '/%2e%2e/server.mjs', '/docs/../server.mjs', '/docs/%2e%2e/server.mjs', '/docs/..%5cserver.mjs', '/app.js%00.png', '/%2e/index.html']) {
    assert.equal(classifyPath(path).status, 403, path);
  }
  // Not in the allowlist -> 404 (includes README, tests, server code, docs)
  for (const path of ['/README.md', '/package.json', '/server.mjs', '/tests/next-steps.test.mjs', '/tests/server.test.mjs', '/docs/QA.md', '/docs/missing.png', '/favicon.ico', '//index.html', '/index.html/']) {
    assert.equal(classifyPath(path).status, 404, path);
  }
  // Malformed input -> 400
  assert.equal(classifyPath('/bad%zz').status, 400);
  assert.equal(classifyPath('index.html').status, 400);
  assert.equal(classifyPath('').status, 400);
  assert.equal(classifyPath('/' + 'a'.repeat(600)).status, 400);
});

test('running server: allowed paths return 200 and the right content type', async (t) => {
  const { child, port } = await startServer();
  t.after(() => child.kill());

  const expectations = [
    ['/', 'text/html; charset=utf-8', 'Unofficial prototype with made-up data.'],
    ['/index.html', 'text/html; charset=utf-8', 'Job Tracker'],
    ['/index.html?utm=demo', 'text/html; charset=utf-8', 'Job Tracker'],
    ['/styles.css', 'text/css; charset=utf-8', '.steps-card'],
    ['/app.js', 'text/javascript; charset=utf-8', 'export function completeStep'],
  ];
  for (const [path, type, snippet] of expectations) {
    const res = await rawRequest(port, path);
    assert.equal(res.status, 200, path);
    assert.equal(res.headers['content-type'], type, path);
    assert.equal(res.headers['x-content-type-options'], 'nosniff', path);
    assert.equal(res.headers['cache-control'], 'no-store', path);
    assert.ok(res.body.toString('utf8').includes(snippet), `${path} body should include expected text`);
  }

  const head = await rawRequest(port, '/app.js', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(head.body.length, 0);
  assert.ok(Number(head.headers['content-length']) > 1000);

  for (const imagePath of ['/docs/cover.png', '/docs/cover-phone.png']) {
    const res = await rawRequest(port, imagePath);
    assert.equal(res.status, 200, imagePath);
    assert.equal(res.headers['content-type'], 'image/png', imagePath);
    assert.deepEqual([...res.body.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47], `${imagePath} should be a PNG`);
  }
});

test('running server: dotfiles, traversal and private files are never served', async (t) => {
  const { child, port } = await startServer();
  t.after(() => child.kill());

  const forbidden = [
    '/.freebuff/project-id',
    '/.freebuff/.gitignore',
    '/.freebuff/',
    '/.gitignore',
    '/.env',
    '/.DS_Store',
    '/%2e%2e/server.mjs',
    '/..%2fserver.mjs',
    '/..%2f..%2f..%2fetc%2fpasswd',
    '/docs/../server.mjs',
    '/docs/%2e%2e/server.mjs',
    '/docs/..%5cserver.mjs',
    '/app.js%00.png',
  ];
  for (const path of forbidden) {
    const res = await rawRequest(port, path);
    assert.equal(res.status, 403, path);
    assert.equal(res.headers['content-type'], 'text/plain; charset=utf-8', path);
    const body = res.body.toString('utf8');
    assert.equal(body, 'Forbidden', path);
    assert.equal(body.includes('root:'), false, path);
  }

  const notPublic = [
    '/README.md',
    '/package.json',
    '/server.mjs',
    '/tests/next-steps.test.mjs',
    '/tests/server.test.mjs',
    '/docs/QA.md',
    '/docs/missing.png',
    '/favicon.ico',
    '/.freebuff/../index.html',
  ];
  for (const path of notPublic) {
    const res = await rawRequest(port, path);
    if (path.includes('..')) {
      assert.equal(res.status, 403, path);
    } else {
      assert.equal(res.status, 404, path);
      assert.equal(res.body.toString('utf8'), 'Not found', path);
    }
  }

  const malformed = await rawRequest(port, '/bad%zz');
  assert.equal(malformed.status, 400);
});

test('running server: only GET and HEAD are allowed', async (t) => {
  const { child, port } = await startServer();
  t.after(() => child.kill());

  for (const method of ['POST', 'PUT', 'DELETE', 'PATCH']) {
    const res = await rawRequest(port, '/index.html', method);
    assert.equal(res.status, 405, method);
    assert.equal(res.headers.allow, 'GET, HEAD', method);
  }
});
