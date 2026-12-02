import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import process from 'node:process';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { loadEnv, parseEnv } from '../src/config/env.js';
import { createApp } from '../src/app.js';

const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const SERVER_ENTRY = path.resolve(TESTS_DIR, '../src/server.js');

async function startTestApp(testRoutes = null) {
  const env = parseEnv({
    NODE_ENV: 'test',
    PORT: '5000',
    FRONTEND_URL: 'http://localhost:5173',
  });
  const app = createApp(env, { testRoutes });
  const httpServer = await new Promise((resolve) => {
    const srv = app.listen(0, '127.0.0.1', () => resolve(srv));
  });
  const address = httpServer.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  return {
    baseUrl,
    env,
    close: () => new Promise((resolve) => httpServer.close(() => resolve())),
  };
}

test('parseEnv accepts valid defaults and rejects invalid env configs safely', () => {
  const valid = parseEnv({});
  assert.equal(valid.nodeEnv, 'development');
  assert.equal(valid.port, 5000);
  assert.equal(valid.frontendUrl, 'http://localhost:5173');

  assert.throws(() => parseEnv({ PORT: 'not-a-number' }), /PORT must be a valid integer/);
  assert.throws(() => parseEnv({ PORT: '70000' }), /Invalid backend environment/);
  assert.throws(() => parseEnv({ FRONTEND_URL: 'invalid-url' }), /Invalid backend environment/);
  assert.throws(() => parseEnv({ NODE_ENV: 'production' }), /FRONTEND_URL/);
  assert.throws(() => parseEnv({ MONGODB_URI: 'http://wrong-scheme' }), /MONGODB_URI/);
  assert.throws(
    () =>
      parseEnv({
        JWT_SECRET: 'same-secret-value-1234',
        PARENT_JWT_SECRET: 'same-secret-value-1234',
      }),
    /PARENT_JWT_SECRET/
  );

  const loaded = loadEnv(
    { NODE_ENV: 'test', PORT: '5055', FRONTEND_URL: 'http://localhost:5173/' },
    { loadDotenv: false }
  );
  assert.equal(loaded.port, 5055);
  assert.equal(loaded.frontendUrl, 'http://localhost:5173');
});

test('GET /api/v1/health returns HTTP 200 with expected payload and security headers', async () => {
  const ctx = await startTestApp();
  try {
    const res = await fetch(`${ctx.baseUrl}/api/v1/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('x-frame-options'));

    const body = await res.json();
    assert.deepEqual(body, {
      success: true,
      message: 'DEXTRO API is running',
      environment: 'test',
    });
  } finally {
    await ctx.close();
  }
});

test('CORS allows configured FRONTEND_URL with credentials and omits untrusted origins', async () => {
  const ctx = await startTestApp();
  try {
    const allowedRes = await fetch(`${ctx.baseUrl}/api/v1/health`, {
      headers: { Origin: 'http://localhost:5173' },
    });
    assert.equal(allowedRes.status, 200);
    assert.equal(allowedRes.headers.get('access-control-allow-origin'), 'http://localhost:5173');
    assert.equal(allowedRes.headers.get('access-control-allow-credentials'), 'true');

    const blockedRes = await fetch(`${ctx.baseUrl}/api/v1/health`, {
      headers: { Origin: 'https://untrusted.example.com' },
    });
    assert.equal(blockedRes.headers.get('access-control-allow-origin'), null);
  } finally {
    await ctx.close();
  }
});

test('Unknown endpoint returns consistent JSON 404 response', async () => {
  const ctx = await startTestApp();
  try {
    const res = await fetch(`${ctx.baseUrl}/api/v1/unknown-endpoint`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.deepEqual(body, {
      success: false,
      message: 'API route not found.',
    });
  } finally {
    await ctx.close();
  }
});

test('Centralized error handler sanitizes malformed JSON, validation errors, and 500 errors', async () => {
  const ctx = await startTestApp((app) => {
    app.post('/api/v1/test-validate', (req, res) => {
      const parsed = z.object({ title: z.string().min(3) }).parse(req.body);
      res.json({ success: true, data: parsed });
    });
    app.get('/api/v1/test-boom', () => {
      throw new Error('Sensitive internal failure detail');
    });
  });
  try {
    const badJsonRes = await fetch(`${ctx.baseUrl}/api/v1/test-validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"broken": ',
    });
    assert.equal(badJsonRes.status, 400);
    assert.deepEqual(await badJsonRes.json(), {
      success: false,
      message: 'Invalid JSON request body.',
    });

    const zodRes = await fetch(`${ctx.baseUrl}/api/v1/test-validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'ab' }),
    });
    assert.equal(zodRes.status, 400);
    const zodBody = await zodRes.json();
    assert.equal(zodBody.success, false);
    assert.equal(zodBody.message, 'Validation failed.');
    assert.ok(Array.isArray(zodBody.errors) && zodBody.errors.length === 1);

    const boomRes = await fetch(`${ctx.baseUrl}/api/v1/test-boom`);
    assert.equal(boomRes.status, 500);
    const boomBody = await boomRes.json();
    assert.deepEqual(boomBody, {
      success: false,
      message: 'Internal server error.',
    });
    assert.ok(!JSON.stringify(boomBody).includes('Sensitive internal failure'));
  } finally {
    await ctx.close();
  }
});

test('server.js process fails safely on invalid env and serves /api/v1/health on startup', async () => {
  const failResult = await new Promise((resolve) => {
    const child = spawn(process.execPath, [SERVER_ENTRY], {
      env: { ...process.env, PORT: 'bad-port', NODE_ENV: 'test' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stderr = '';
    child.stderr.on('data', (chunk) => {
      stderr += String(chunk);
    });
    child.on('exit', (code) => resolve({ code, stderr }));
  });
  assert.equal(failResult.code, 1);
  assert.match(failResult.stderr, /Startup Failed/);

  const serverChild = spawn(process.execPath, [SERVER_ENTRY], {
    env: { ...process.env, PORT: '5099', NODE_ENV: 'development', FRONTEND_URL: 'http://localhost:5173' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  try {
    let stdout = '';
    serverChild.stdout.on('data', (chunk) => {
      stdout += String(chunk);
    });

    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Server did not start cleanly: ${stdout}`)), 8000);
      const check = () => {
        if (stdout.includes('DEXTRO API server running on http://localhost:5099')) {
          clearTimeout(timer);
          resolve();
        }
      };
      serverChild.stdout.on('data', check);
      serverChild.on('exit', (code) => {
        clearTimeout(timer);
        reject(new Error(`Server exited prematurely with code ${code}`));
      });
    });

    const healthRes = await fetch('http://127.0.0.1:5099/api/v1/health');
    assert.equal(healthRes.status, 200);
    assert.deepEqual(await healthRes.json(), {
      success: true,
      message: 'DEXTRO API is running',
      environment: 'development',
    });
  } finally {
    serverChild.kill();
  }
});
