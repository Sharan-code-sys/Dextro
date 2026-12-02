/**
 * Builds the health check handler exposing safe API status metadata only.
 */
export function createHealthController(env) {
  return function getHealth(_req, res) {
    res.status(200).json({
      success: true,
      message: 'DEXTRO API is running',
      environment: env.nodeEnv,
    });
  };
}
