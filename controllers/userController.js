const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendErrorResponse = require("../utils/sendError");
const logger = require("../utils/logger");
const School = require("../models/School");

const Student = require("../models/Student");
const ClassStudentAssoc = require("../models/ClassStudentAssoc");

const registerAdmin = async (req, res) => {
  try {
    const { name, email, password, role, schoolId } = req.body;

    if (!name || !email || !password) {
      return sendErrorResponse(
        res,
        400,
        "Name, email and password are required",
      );
    }

    if (role === "schoolAdmin") {
      if (!schoolId) {
        return sendErrorResponse(
          res,
          400,
          "schoolId is required for School Admin",
        );
      }

      const schoolExists = await School.findById(schoolId);

      if (!schoolExists) {
        return sendErrorResponse(res, 404, "School not found");
      }
    }

    const existingmail = await User.findOne({ email });
    if (existingmail) {
      return sendErrorResponse(res, 409, "Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      schoolId: role === "schoolAdmin" ? schoolId : null,
    });

    if (!user) {
      return sendErrorResponse(res, 500, "Failed to create user");
    }

    let userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      schoolId: user.schoolId,
    };

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      userData,
      token,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendErrorResponse(res, 400, "Email and password are required");
    }

    let user;

    user = await User.findOne({ email });

    let role;

    if (user) {
      role = user.role;
    } else {
      user = await Student.findOne({ email });

      if (!user) {
        return sendErrorResponse(res, 404, "User not found");
      }

      role = "student";
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return sendErrorResponse(res, 401, "Invalid credentials");
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: role,
        schoolId: user.schoolId,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(200).json({
      success: true,
      message: `${role} logged in successfully`,
      token,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const createSchool = async (req, res) => {
  try {
    const { schoolName, address, contactNumber } = req.body;
    if (!schoolName || !address) {
      return sendErrorResponse(
        res,
        400,
        "School name and address are required",
      );
    }
    let existingSchool = await School.findOne({ schoolName: schoolName });

    if (existingSchool) {
      return sendErrorResponse(
        res,
        409,
        "School with this name already exists",
      );
    }
    const school = await School.create({
      schoolName: schoolName,
      address,
      contactNumber,
      createdBy: req.user.id,
    });
    if (!school) {
      return sendErrorResponse(res, 500, "Failed to create school");
    }
    return res
      .status(201)
      .json({ success: true, message: "School created successfully" });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const studentRegister = async (req, res) => {
  try {
    let { name, email, password, address, contactNumber } = req.body;
    let finalSchoolId;
    if (req.user.role === "schoolAdmin") {
      finalSchoolId = req.user.schoolId;
    } else {
      finalSchoolId = req.body.schoolId;
    }

    if (!name || !email || !password || !finalSchoolId) {
      return sendErrorResponse(res, 400, "All fields are required");
    }

    let existingmail = await User.findOne({ email });
    if (existingmail) {
      return sendErrorResponse(res, 409, "Email already exists");
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    let student = await Student.create({
      name,
      email,
      password: hashedPassword,
      schoolId: finalSchoolId,
      contactNumber,
      address,
      role: "student",
      createdBy: req.user._id,
      enrolment: [
        {
          schoolId: finalSchoolId,
          status: "active",
          enrolledAt: new Date(),
        },
      ],
    });

    if (!student) {
      return sendErrorResponse(res, 500, "Failed to create student");
    }

    let data = {
      id: student._id,
      name: student.name,
      email: student.email,
      schoolId: student.schoolId,
      contactNumber: student.contactNumber,
      address: student.address,
    };

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      data,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const updateStudent = async (req, res) => {
  try {
    let studentId;

    const { name, email, address, contactNumber, password } = req.body;

    if (req.user.role === "student") {
      studentId = req.user.id;
    } else {
      studentId = req.query.studentId;
    }

    if (!studentId) {
      return sendErrorResponse(res, 400, "studentId is required");
    }

    let student = await Student.findById(studentId);

    if (!student) {
      return sendErrorResponse(res, 404, "Student not found");
    }

    if (
      req.user.role === "schoolAdmin" &&
      student.schoolId.toString() !== req.user.schoolId.toString()
    ) {
      return sendErrorResponse(res, 403, "Unauthorized access");
    }

    if (email) {
      const existing = await Student.findOne({
        email,
        _id: { $ne: studentId },
      });

      if (existing) {
        return sendErrorResponse(res, 409, "Email already in use");
      }
    }

    let updatedData = {
      name,
      email,
      address,
      contactNumber,
    };

    if (password) {
      updatedData.password = await bcrypt.hash(password, 10);
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      studentId,
      updatedData,
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const getStudent = async (req, res) => {
  try {
    let { schoolId, classId } = req.query;

    let finalSchoolId;

    if (req.user.role === "schoolAdmin") {
      finalSchoolId = req.user.schoolId;
    } else {
      finalSchoolId = schoolId;
    }

    if (!finalSchoolId) {
      return sendErrorResponse(res, 400, "schoolId is required");
    }

    let studentQuery = { schoolId: finalSchoolId };

    if (classId) {
      const assoc = await ClassStudentAssoc.find({ classId }).select(
        "studentId",
      );

      const studentIds = assoc.map((a) => a.studentId);

      studentQuery._id = { $in: studentIds };
    }

    const students = await Student.find(studentQuery);

    return res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      data: students,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

module.exports = {
  registerAdmin,
  loginUser,
  createSchool,
  studentRegister,
  getStudent,
  updateStudent,
};
