const mongoose = require("mongoose");
const { Schema } = mongoose;

const studentSchema = new Schema(
  {
    name: {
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
    schoolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
    },
    email: {
      type: String,
      required: true,
      min: 3,
    },
    password: {
      type: String,
      required: true,
      min: 6,
    },
    role: {
      type: String,
      default: "student",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    enrolment: [
      {
        schoolId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "School",
        },
        status: {
          type: String,
          enum: ["active", "transferred", "disabled"],
          default: "active",
        },
        enrolledAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
