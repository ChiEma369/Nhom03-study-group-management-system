function errorMiddleware(error, req, res, next) {
  console.error(error);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Lỗi máy chủ",
  });
}

module.exports = errorMiddleware;