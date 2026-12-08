
const errorHandler = (err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "خطایی در پردازش درخواست رخ داده است.",
  });
};

module.exports = errorHandler;
