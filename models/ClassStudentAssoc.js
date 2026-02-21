const mongoose = require("mongoose");
const Student = require("./Student");
const { Schema } = mongoose;
const classStudentAssocSchema = new Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Class",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
  },
  { timestamps: true },
);
const ClassStudentAssoc = mongoose.model(
  "ClassStudentAssoc",
  classStudentAssocSchema,
);
module.exports = ClassStudentAssoc;
