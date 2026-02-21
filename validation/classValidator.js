const Joi = require("joi");

exports.createClassSchema = Joi.object({
  className: Joi.string().min(1).required(),
  section: Joi.string().min(1).required(),
  classTeacher: Joi.string().min(2).required(),
  classCapacity: Joi.number().integer().min(1).required(),
  schoolId: Joi.string().hex().length(24).optional(),
});

exports.updateClassSchema = Joi.object({
  classId: Joi.string().hex().length(24).required(),
});

exports.updateClassBodySchema = Joi.object({
  className: Joi.string().min(1),
  section: Joi.string().min(1),
   classTeacher: Joi.string().min(2).required(),
  principal: Joi.string().min(2).required(),
  classCapacity: Joi.number().integer().min(1),
});

exports.classStudentAssocSchema = Joi.object({
  classId: Joi.string().hex().length(24).required(),
  studentId: Joi.string().hex().length(24).required(),
});

exports.changeStudentClassSchema = Joi.object({
  studentId: Joi.string().hex().length(24).required(),
  newClassId: Joi.string().hex().length(24).required(),
});

exports.transferStudentSchoolSchema = Joi.object({
  studentId: Joi.string().hex().length(24).required(),
  newSchoolId: Joi.string().hex().length(24).required(),
});

exports.getClassSchema = Joi.object({
  schoolId: Joi.string().hex().length(24).optional(),
});
