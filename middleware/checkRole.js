const sendErrorResponse = require("../utils/sendError");

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendErrorResponse(
        res,
        401,
        "Unauthorized: User not found in request",
      );
    }
    console.log(allowedRoles);
    console.log(req.user.role);

    if (!allowedRoles.includes(req.user.role)) {
      return sendErrorResponse(
        res,
        403,
        `Forbidden: ${req.user.role} does not have access to this resource`,
      );
    }

    next();
  };
};

module.exports = checkRole;
