const School = require("../models/School");
const logger = require("../utils/logger");
const sendErrorResponse = require("../utils/sendError");

const updateSchool = async (req, res) => {
  try {
    const { schoolName, address, contactNumber } = req.body;

    let finalSchoolId;

    if (req.user.role === "schoolAdmin") {
      finalSchoolId = req.user.schoolId;
    } else if (req.user.role === "superAdmin") {
      finalSchoolId = req.query.schoolId;
    } else {
      return sendErrorResponse(res, 403, "Unauthorized role");
    }

    if (!finalSchoolId) {
      return sendErrorResponse(res, 400, "schoolId is required");
    }

    const school = await School.findById(finalSchoolId);
    if (!school) {
      return sendErrorResponse(res, 404, "School not found");
    }

    if (schoolName) {
      const existing = await School.findOne({
        schoolName,
        _id: { $ne: finalSchoolId },
      });

      if (existing) {
        return sendErrorResponse(res, 409, "School name already in use");
      }
    }
    const updatedSchool = await School.findByIdAndUpdate(
      finalSchoolId,
      {
        schoolName,
        address,
        contactNumber,
      },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      success: true,
      message: "School updated successfully",
      data: updatedSchool,
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
const getSchool = async (req, res) => {
  try {
    let school;

    if (req.user.role === "schoolAdmin") {
      school = await School.findById(req.user.schoolId);

      if (!school) {
        return sendErrorResponse(res, 404, "School not found");
      }

      return res.status(200).json({
        success: true,
        message: "School fetched successfully",
        data: school,
      });
    } else if (req.user.role === "superAdmin") {
      if (req.query.schoolId) {
        school = await School.findById(req.query.schoolId);

        if (!school) {
          return sendErrorResponse(res, 404, "School not found");
        }

        return res.status(200).json({
          success: true,
          message: "School fetched successfully",
          data: school,
        });
      } else {
        const schools = await School.find();

        return res.status(200).json({
          success: true,
          message: "All schools fetched successfully",
          data: schools,
        });
      }
    } else {
      return sendErrorResponse(res, 403, "Unauthorized role");
    }
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};

const deleteSchool = async (req, res) => {
  try {
    let finalSchoolId;

   
    if (req.user.role === "superAdmin") {
      finalSchoolId = req.query.schoolId;
    } else {
      return sendErrorResponse(res, 403, "Unauthorized role");
    }

    if (!finalSchoolId) {
      return sendErrorResponse(res, 400, "schoolId is required");
    }

    const school = await School.findById(finalSchoolId);
    if (!school) {
      return sendErrorResponse(res, 404, "School not found");
    }

    await School.findByIdAndDelete(finalSchoolId);

    return res.status(200).json({
      success: true,
      message: "School deleted successfully",
    });
  } catch (error) {
    console.error(error);
    logger.error(error.message);
    return sendErrorResponse(res, 500, error.message);
  }
};
module.exports = { updateSchool, getSchool, deleteSchool };
