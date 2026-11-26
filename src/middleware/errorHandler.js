export function notFound(req, res) {
  res.status(404).json({ error: `No route for ${req.method} ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.name === 'ValidationError') {
    const fields = Object.fromEntries(
      Object.entries(err.errors).map(([k, v]) => [k, v.kind === 'Date' ? 'Pick a valid date' : v.kind === 'Number' ? 'Enter a number' : v.message])
    );
    return res.status(400).json({ error: 'Some fields need fixing.', fields });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Some fields need fixing.', fields: { [err.path]: 'That value is not valid' } });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue ?? {})[0] ?? 'field';
    return res.status(400).json({ error: 'Some fields need fixing.', fields: { [field]: 'Another model already uses this' } });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON.' });
  }
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.status === 404 ? 'Not found.' : err.message });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on our side. Try again in a minute.' });
}
