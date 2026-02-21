const Joi = require("joi");

const createSchoolSchema = Joi.object({
  schoolName: Joi.string().min(3).max(100).required(),
  address: Joi.string().min(5).required(),
  contactNumber: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .optional(),
});

const updateSchoolSchema = Joi.object({
  schoolName: Joi.string().min(3).max(100),
  address: Joi.string().min(5),
  contactNumber: Joi.string().pattern(/^[0-9]{10}$/),
});

module.exports = {
  createSchoolSchema,
  updateSchoolSchema,
};
