import { Router } from 'express';
import { createHealthController } from '../controllers/healthController.js';

/**
 * Health check router mounted under /api/v1/health.
 */
export function createHealthRoutes(env) {
  const router = Router();
  const getHealth = createHealthController(env);

  router.get('/', getHealth);

  return router;
}
