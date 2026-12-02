/**
 * Handles requests to unknown API endpoints with a clean JSON 404 response.
 */
export function notFound(_req, res) {
  res.status(404).json({
    success: false,
    message: 'API route not found.',
  });
}
