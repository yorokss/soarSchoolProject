require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const hpp = require("hpp");
const swaggerDocs = require("./swagger");

const mongoSanitize = require("./middleware/mongoSanitize");
const xssSanitize = require("./middleware/xssSanitize");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(cors());
app.use(helmet());
app.use(mongoSanitize);
app.use(xssSanitize);
app.use(hpp());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use("/api", limiter);

app.use("/api/v1/user", require("./routes/user"));
app.use("/api/v1/class", require("./routes/class"));
app.use("/api/v1/school", require("./routes/school"));
swaggerDocs(app);

app.use(errorHandler);

module.exports = app;