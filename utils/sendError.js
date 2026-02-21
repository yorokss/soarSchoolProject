const logger = require("./logger");

const sendErrorResponse = (res, statusCode = 500, message = "Error") => {
  if (typeof statusCode !== "number") {
    console.error("Invalid statusCode passed:", statusCode);
    statusCode = 500;
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = sendErrorResponse;
