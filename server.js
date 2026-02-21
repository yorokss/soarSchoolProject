require("dotenv").config();
const app = require("./index");
const connectDB = require("./db");

connectDB();

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});