const sendErrorResponse = require("../utils/sendError");

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    return sendErrorResponse(res, 400, error.details[0].message);
  }

  next();
};

module.exports = validate;
