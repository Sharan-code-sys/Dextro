import { Router } from 'express';
import { createHealthRoutes } from './healthRoutes.js';

/**
 * Top-level /api/v1 router combining modular feature routers.
 */
export function createApiRouter(env) {
  const router = Router();

  router.use('/health', createHealthRoutes(env));

  return router;
}
