function errorHandler(err, req, res, next) {
  console.error(`error: ${err.message}`);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || "internal server error",
  });
}

module.exports = errorHandler;