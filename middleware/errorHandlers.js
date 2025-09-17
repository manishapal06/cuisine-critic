// middleware/errorHandlers.js

// Not Found middleware
exports.notFound = (req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
};

// General error handler
exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Server Error',
    // in development you might include stack: err.stack
  });
};