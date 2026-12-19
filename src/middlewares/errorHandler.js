function errorHandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  // MySQL duplicate key and foreign-key errors.
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'This value already exists.' });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ error: 'The selected category does not exist.' });
  }

  const status = Number.isInteger(err.status) ? err.status : 500;
  res.status(status).json({
    error: status === 500 ? 'Internal server error' : err.message
  });
}

module.exports = errorHandler;
