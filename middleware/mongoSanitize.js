const sanitize = (obj) => {
  if (!obj || typeof obj !== "object") return obj;

  Object.keys(obj).forEach((key) => {
    if (key.startsWith("$") || key.includes(".")) {
      delete obj[key];
    } else if (typeof obj[key] === "object") {
      sanitize(obj[key]);
    }
  });

  return obj;
};

const mongoSanitize = (req, res, next) => {
  req.body = sanitize(req.body);
  req.params = sanitize(req.params);

  next();
};

module.exports = mongoSanitize;
