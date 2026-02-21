const Joi = require("joi");

const studentRegisterSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  address: Joi.string().min(5).required(),
  contactNumber: Joi.string()
   .min(10)
    .required(),
  schoolId: Joi.string().hex().length(24),
});

module.exports = {
  studentRegisterSchema,
};
