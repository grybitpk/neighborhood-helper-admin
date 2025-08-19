const errorHandler = (error, req, res, next) => {
  console.error('Error:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    body: req.body,
    query: req.query,
    params: req.params,
    user: req.user?.id,
    timestamp: new Date().toISOString(),
  });

  // Validation errors
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.details).map(detail => detail.message);
    return res.status(400).json({
      message: 'Validation failed',
      errors: messages,
    });
  }

  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      message: 'Invalid token',
    });
  }

  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      message: 'Token expired',
    });
  }

  // Database errors
  if (error.code === '23505') {
    return res.status(409).json({
      message: 'Duplicate entry. Resource already exists.',
    });
  }

  if (error.code === '23503') {
    return res.status(400).json({
      message: 'Foreign key constraint violation.',
    });
  }

  if (error.code === '23502') {
    return res.status(400).json({
      message: 'Required field is missing.',
    });
  }

  // File upload errors
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      message: 'File too large',
    });
  }

  // Custom application errors
  if (error.statusCode) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  // Default server error
  res.status(500).json({
    message: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { 
      error: error.message,
      stack: error.stack 
    }),
  });
};

module.exports = errorHandler;
