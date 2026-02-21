const Joi = require("joi");


const registerAdminSchema = Joi.object({
  name: Joi.string().min(3).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).required(),

  role: Joi.string()
    .valid("superAdmin", "schoolAdmin")
    .required(),

  schoolId: Joi.when("role", {
    is: "schoolAdmin",
    then: Joi.string().hex().length(24).required(),
    otherwise: Joi.forbidden(),
  }),
});


const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = {
  loginSchema,registerAdminSchema
};
