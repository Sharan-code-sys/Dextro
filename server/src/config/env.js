import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

/*
 * DEXTRO 2.0 Backend Configuration Loader & Validator
 *
 * Architecture Refinements Recorded for Subsequent Phase 3 Batches:
 * - Batch 3C: Enforce non-empty MONGODB_URI + Mongoose Atlas connection + multi-doc transactions + idempotency keys.
 * - Batch 3D: Enforce strong JWT_SECRET & PARENT_JWT_SECRET, bcrypt/argon2 password & PIN hashing (no universal prod PIN),
 *             short-lived access tokens + refresh-token rotation, CSRF protection for cookie mutations, and child consent checks.
 * - Batch 3E/3F: Enforce server-side reward/economy validation and safe one-time localStorage migration.
 */

const CONFIG_DIR = path.dirname(fileURLToPath(import.meta.url));
export const SERVER_ENV_PATH = path.resolve(CONFIG_DIR, '../../.env');

const envSchema = z
  .object({
    NODE_ENV: z.preprocess(
      (val) => (val === undefined || String(val).trim() === '' ? undefined : String(val).trim()),
      z.enum(['development', 'test', 'production']).default('development')
    ),
    PORT: z.preprocess(
      (val) => (val === undefined || String(val).trim() === '' ? undefined : Number(val)),
      z
        .number({ error: 'PORT must be a valid integer.' })
        .int('PORT must be an integer.')
        .min(1, 'PORT must be at least 1.')
        .max(65535, 'PORT must be at most 65535.')
        .default(5000)
    ),
    FRONTEND_URL: z.preprocess(
      (val) => (val === undefined || String(val).trim() === '' ? undefined : String(val).trim()),
      z
        .url('FRONTEND_URL must be a valid URL.')
        .refine((url) => /^https?:\/\//i.test(url), {
          message: 'FRONTEND_URL must begin with http:// or https://.',
        })
        .default('http://localhost:5173')
    ),
    MONGODB_URI: z.preprocess(
      (val) => (val === undefined ? '' : String(val).trim()),
      z
        .string()
        .refine((uri) => uri === '' || /^mongodb(\+srv)?:\/\/.+/i.test(uri), {
          message: 'MONGODB_URI must start with mongodb:// or mongodb+srv:// when set.',
        })
        .default('')
    ),
    JWT_SECRET: z.preprocess(
      (val) => (val === undefined ? '' : String(val).trim()),
      z
        .string()
        .refine((secret) => secret === '' || secret.length >= 16, {
          message: 'JWT_SECRET must be at least 16 characters when configured.',
        })
        .default('')
    ),
    PARENT_JWT_SECRET: z.preprocess(
      (val) => (val === undefined ? '' : String(val).trim()),
      z
        .string()
        .refine((secret) => secret === '' || secret.length >= 16, {
          message: 'PARENT_JWT_SECRET must be at least 16 characters when configured.',
        })
        .default('')
    ),
  })
  .superRefine((data, ctx) => {
    if (data.JWT_SECRET && data.PARENT_JWT_SECRET && data.JWT_SECRET === data.PARENT_JWT_SECRET) {
      ctx.addIssue({
        code: 'custom',
        path: ['PARENT_JWT_SECRET'],
        message: 'PARENT_JWT_SECRET must differ from JWT_SECRET when both are configured.',
      });
    }
  });

/**
 * Parses and validates raw environment variables cleanly without leaking secret values.
 */
export function parseEnv(rawEnv = process.env) {
  const result = envSchema.safeParse(rawEnv);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'ENV'}: ${issue.message}`)
      .join('; ');
    const err = new Error(`Invalid backend environment configuration (${details})`);
    err.code = 'INVALID_ENV';
    throw err;
  }

  const parsed = result.data;
  if (parsed.NODE_ENV === 'production' && (!rawEnv.FRONTEND_URL || !String(rawEnv.FRONTEND_URL).trim())) {
    const err = new Error(
      'Invalid backend environment configuration (FRONTEND_URL: Must be explicitly set in production.)'
    );
    err.code = 'INVALID_ENV';
    throw err;
  }

  return Object.freeze({
    nodeEnv: parsed.NODE_ENV,
    port: parsed.PORT,
    frontendUrl: parsed.FRONTEND_URL.replace(/\/+$/, ''),
    hasDatabaseConfigured: Boolean(parsed.MONGODB_URI),
    hasJwtConfigured: Boolean(parsed.JWT_SECRET),
    hasParentJwtConfigured: Boolean(parsed.PARENT_JWT_SECRET),
  });
}

/**
 * Loads server/.env if present and returns validated runtime configuration.
 */
export function loadEnv(rawEnv = process.env, { loadDotenv = true, envPath = SERVER_ENV_PATH } = {}) {
  if (loadDotenv) {
    dotenv.config({ path: envPath });
  }
  return parseEnv(rawEnv);
}
