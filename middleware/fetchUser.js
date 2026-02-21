const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Student = require("../models/Student");
const sendErrorResponse = require("../utils/sendError");

const fetchUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendErrorResponse(res, 401, "No token provided");
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user;

    if (decoded.role === "student") {
      user = await Student.findById(decoded.id).select("-password");
    } else {
      user = await User.findById(decoded.id).select("-password");
    }

    if (!user) {
      return sendErrorResponse(res, 404, "User not found");
    }

    req.user = {
      id: user._id,
      role: decoded.role,
      schoolId: user.schoolId,
    };

    next();
  } catch (error) {
    return sendErrorResponse(res, 401, "Invalid token");
  }
};

module.exports = fetchUser;
