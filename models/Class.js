const mongoose = require("mongoose");
const { Schema } = mongoose;
const classSchema = new Schema(
  {
    className: {
      type: String,
      required: true,
      min: 3,
    },
    section: {
      type: String,
      required: true,
    },
    classTeacher: {
      type: String,
      ref: "teacher",
    },
    schoolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    classCapacity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true },
);
const Class = mongoose.model("Class", classSchema);
module.exports = Class;
