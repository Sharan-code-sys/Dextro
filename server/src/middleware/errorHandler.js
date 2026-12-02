/**
 * Centralized Express error handler ensuring consistent, sanitized JSON error responses.
 */
export function createErrorHandler(env) {
  return function errorHandler(err, _req, res, next) {
    if (res.headersSent) {
      next(err);
      return;
    }

    if (err?.name === 'ZodError') {
      res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors: err.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }

    if (err instanceof SyntaxError && err.type === 'entity.parse.failed') {
      res.status(400).json({
        success: false,
        message: 'Invalid JSON request body.',
      });
      return;
    }

    if (err?.type === 'entity.too.large') {
      res.status(413).json({
        success: false,
        message: 'Request payload exceeds the maximum allowed size.',
      });
      return;
    }

    const rawStatus = Number(err?.statusCode || err?.status);
    const isClientError = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus < 500;
    const statusCode = isClientError ? rawStatus : 500;
    const publicMessage = isClientError && err?.message ? err.message : 'Internal server error.';

    if (!isClientError && env?.nodeEnv !== 'test') {
      console.error('[DEXTRO API Error]', err?.message || err);
    }

    res.status(statusCode).json({
      success: false,
      message: publicMessage,
    });
  };
}
