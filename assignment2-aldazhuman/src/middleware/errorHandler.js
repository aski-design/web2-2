function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return send(res, 400, { message: 'Invalid JSON in request body' });
  }
  if (err.type === 'entity.too.large') {
    return send(res, 413, { message: 'Request body is too large' });
  }

  if (err.status && err.status < 500) {
    return send(res, err.status, { message: err.message, details: err.details });
  }

  console.error(`[${req.id}]`, err.stack);
  send(res, 500, { message: 'Internal server error', requestId: req.id });
}

function send(res, status, fields) {
  res.status(status).json({ error: { status, ...fields } });
}

module.exports = errorHandler;
