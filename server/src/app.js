import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { createApiRouter } from './routes/index.js';
import { notFound } from './middleware/notFound.js';
import { createErrorHandler } from './middleware/errorHandler.js';

/**
 * Creates a configured Express application with security headers, CORS, parsing,
 * rate limiting, versioned API routes, and centralized error handling.
 */
export function createApp(env, { testRoutes = null } = {}) {
  const app = express();

  // Disable framework fingerprint header alongside Helmet protections
  app.disable('x-powered-by');

  // 1. Security HTTP headers
  app.use(helmet());

  // 2. Explicit single-origin CORS policy with credentials enabled for future HTTP-only cookies
  app.use(
    cors({
      origin(requestOrigin, callback) {
        if (!requestOrigin || requestOrigin === env.frontendUrl) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
    })
  );

  // 3. Baseline API rate limiter
  app.use(
    '/api',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 200,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: {
        success: false,
        message: 'Too many requests from this client. Please try again shortly.',
      },
    })
  );

  // 4. Body & cookie parsing with conservative payload limits
  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));
  app.use(cookieParser());

  // 5. Versioned REST API routes
  app.use('/api/v1', createApiRouter(env));

  // Optional isolated test hooks used only in automated unit/integration test suites
  if (typeof testRoutes === 'function') {
    testRoutes(app);
  }

  // 6. 404 & centralized error handlers (must come last)
  app.use(notFound);
  app.use(createErrorHandler(env));

  return app;
}
