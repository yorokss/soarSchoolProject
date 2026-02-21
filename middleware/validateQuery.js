const sendErrorResponse = require("../utils/sendError");

const validateQuery = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.query);

  if (error) {
    return sendErrorResponse(res, 400, error.details[0].message);
  }

  next();
};

module.exports = validateQuery;
