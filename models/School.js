const mongoose = require("mongoose");
const { Schema } = mongoose;
const schoolSchema = new Schema(
  {
    schoolName: {
      type: String,
      required: true,
      min: 3,
    },
    address: {
      type: String,
      required: true,
      min: 3,
    },
    contactNumber: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);
const School = mongoose.model("School", schoolSchema);
module.exports = School;
