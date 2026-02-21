const Class = require("../models/Class");
const sendErrorResponse = require("../utils/sendError");
const logger = require("../utils/logger");
const School = require("../models/School");
const Student = require("../models/Student");
const ClassStudentAssoc = require("../models/classStudentAssoc");
const createClass = async (req, res) => {
  try {
    const { className, classTeacher, classCapacity, section } =
      req.body;

    let finalSchoolId;

    if (!className || !classTeacher || !classCapacity) {
      return sendErrorResponse(res, 400, "All fields are required");
    }

    if (req.user.role === "schoolAdmin") {
      finalSchoolId = req.user.schoolId;
    } else {
      finalSchoolId = req.body.schoolId;
    }

    if (!finalSchoolId) {
      return sendErrorResponse(res, 400, "School ID is required");
    }
    let school = await School.findById(finalSchoolId);
    if (!school) {
      return sendErrorResponse(res, 400, "School not found");
    }
    let sectionUpper = section.toUpperCase();
    let existingClass = await Class.findOne({
      className,
      schoolId: finalSchoolId,
      section: sectionUpper,
    });
    if (existingClass) {
      return sendErrorResponse(
        res,
        409,
        "Class with the same name and section already exists in this school",
      );
    }

    const newClass = await Class.create({
      className,
      section: sectionUpper,
      classTeacher,
      classCapacity,
      schoolId: finalSchoolId,
      createdBy: req.user._id,
    });

    if (!newClass) {
      return sendErrorResponse(res, 500, "Failed to create class");
    }

    return res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: newClass,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const updateClass = async (req, res) => {
  try {
    const { className, classTeacher, classCapacity, section, principal } =
      req.body;
    const { classId } = req.query;

    let clas = await Class.findById(classId);
    if (!clas) {
      return sendErrorResponse(res, 404, "Class not found");
    }
    if (
      req.user.role === "schoolAdmin" &&
      clas.schoolId.toString() !== req.user.schoolId.toString()
    ) {
      return sendErrorResponse(res, 403, "Unauthorized access");
    }
    let sectionUpper = section ? section.toUpperCase() : clas.section;
    if (className || sectionUpper) {
      let existing = await Class.findOne({
        className: className || clas.className,
        section: sectionUpper,
        schoolId: clas.schoolId,
        _id: { $ne: classId },
      });

      if (existing) {
        return sendErrorResponse(
          res,
          409,
          "Class with same name and section already exists",
        );
      }
    }

    const updatedClass = await Class.findByIdAndUpdate(
      classId,
      {
        className,
        classTeacher,
        classCapacity,
        section: sectionUpper,
        principal,
      },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      success: true,
      message: "Class updated successfully",
      data: updatedClass,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const getClass = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === "schoolAdmin") {
      query.schoolId = req.user.schoolId;
    } else if (req.user.role === "superAdmin" && req.query.schoolId) {
      query.schoolId = req.query.schoolId;
    }

    const classes = await Class.find(query);

    return res.status(200).json({
      success: true,
      message: "Classes fetched successfully",
      data: classes,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const deleteClass = async (req, res) => {
  try {
    const { classId } = req.query;

    let clas = await Class.findById(classId);
    if (!clas) {
      return sendErrorResponse(res, 404, "Class not found");
    }

    if (
      req.user.role === "schoolAdmin" &&
      clas.schoolId.toString() !== req.user.schoolId.toString()
    ) {
      return sendErrorResponse(res, 403, "Unauthorized access");
    }

    await Class.findByIdAndDelete(classId);

    return res.status(200).json({
      success: true,
      message: "Class deleted successfully",
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const classStudentAssoc = async (req, res) => {
  try {
    console.log(req.user);
    const { classId, studentId } = req.body;

    if (!classId || !studentId) {
      return sendErrorResponse(
        res,
        400,
        "Class ID and Student ID are required",
      );
    }
    if (req.user.role == "schoolAdmin") {
    }
    const clas = await Class.findById(classId);
    if (!clas) {
      return sendErrorResponse(res, 404, "Class not found");
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return sendErrorResponse(res, 404, "Student not found");
    }
    if (req.user.role === "schoolAdmin") {
      if (
        clas.schoolId.toString() !== req.user.schoolId.toString() ||
        student.schoolId.toString() !== req.user.schoolId.toString()
      ) {
        return sendErrorResponse(
          res,
          403,
          "Unauthorized: Class and Student must belong to your school",
        );
      }
    }
    if (student.schoolId.toString() !== clas.schoolId.toString()) {
      return sendErrorResponse(
        res,
        403,
        "Student and Class must belong to same school",
      );
    }

    const isActive = student.enrolment.some(
      (enroll) =>
        enroll.schoolId.toString() === clas.schoolId.toString() &&
        enroll.status === "active",
    );

    if (!isActive) {
      return sendErrorResponse(
        res,
        403,
        "Student not actively enrolled in this school",
      );
    }

    const alreadyExists = await ClassStudentAssoc.findOne({
      classId,
      studentId,
    });

    if (alreadyExists) {
      return sendErrorResponse(
        res,
        409,
        "Student already assigned to this class",
      );
    }

    const totalStudents = await ClassStudentAssoc.countDocuments({ classId });

    if (totalStudents >= clas.classCapacity) {
      return sendErrorResponse(res, 400, "Class capacity reached");
    }

    const studentClassAssoc = await ClassStudentAssoc.create({
      classId,
      studentId,
      schoolId: clas.schoolId,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Student added to class successfully",
      data: studentClassAssoc,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const changeStudentClass = async (req, res) => {
  try {
    const { studentId, newClassId } = req.body;

    let student = await Student.findById(studentId);
    if (!student) {
      return sendErrorResponse(res, 404, "Student not found");
    }

    let clas = await Class.findById(newClassId);
    if (!clas) {
      return sendErrorResponse(res, 404, "Class not found");
    }

    if (student.schoolId.toString() !== clas.schoolId.toString()) {
      return sendErrorResponse(
        res,
        400,
        "Student and Class must belong to same school",
      );
    }

    if (
      req.user.role === "schoolAdmin" &&
      student.schoolId.toString() !== req.user.schoolId.toString()
    ) {
      return sendErrorResponse(res, 403, "Unauthorized");
    }

    await ClassStudentAssoc.deleteMany({ studentId });

    await ClassStudentAssoc.create({
      classId: newClassId,
      studentId,
      schoolId: student.schoolId,
    });

    return res.status(200).json({
      success: true,
      message: "Student class changed successfully",
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const transferStudentSchool = async (req, res) => {
  try {
    if (req.user.role !== "superAdmin") {
      return sendErrorResponse(res, 403, "Only SuperAdmin can transfer school");
    }

    const { studentId, newSchoolId } = req.body;

    let student = await Student.findById(studentId);

    if (!student) {
      return sendErrorResponse(res, 404, "Student not found");
    }

    if (student.schoolId.toString() === newSchoolId) {
      return sendErrorResponse(res, 400, "Already in same school");
    }

    student.enrolment.forEach((e) => {
      if (e.status === "active") {
        e.status = "transferred";
      }
    });

    student.enrolment.push({
      schoolId: newSchoolId,
      status: "active",
      enrolledAt: new Date(),
    });

    student.schoolId = newSchoolId;

    await student.save();

    await ClassStudentAssoc.deleteMany({ studentId });

    return res.status(200).json({
      success: true,
      message: "Student transferred successfully",
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
module.exports = {
  createClass,
  classStudentAssoc,

  updateClass,
  deleteClass,
  getClass,
  transferStudentSchool,
  changeStudentClass,
};
