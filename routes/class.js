const router = require("express").Router();
const {
  createClass,
  classStudentAssoc,
  getClass,
  updateClass,
  deleteClass,
  changeStudentClass,
  transferStudentSchool,
} = require("../controllers/classController");
const checkRole = require("../middleware/checkRole");
const fetchUser = require("../middleware/fetchUser");
const validate = require("../middleware/validate");
const validateQuery = require("../middleware/validateQuery");

const Joi = require("joi");
const {
  createClassSchema,

  classStudentAssocSchema,
  changeStudentClassSchema,
  transferStudentSchoolSchema,
  updateClassSchema,
  updateClassBodySchema,
} = require("../validation/classValidator");

/**
 * @swagger
 * /class/create-class:
 *   post:
 *     summary: Create a new Class
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - className
 *               - classTeacher
 *               - classCapacity
 *             properties:
 *               className:
 *                 type: string
 *               section:
 *                 type: string
 *               classTeacher:
 *                 type: string
 *               principal:
 *                 type: string
 *               classCapacity:
 *                 type: integer
 *               schoolId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Class created successfully
 *       400:
 *         description: Missing required fields or School not found
 *       409:
 *         description: Class with same name and section already exists
 *       500:
 *         description: Internal server error
 */
router.post(
  "/create-class",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin"),
  validate(createClassSchema),
  createClass,
);
/**
 * @swagger
 * /class/updateClass:
 *   put:
 *     summary: Update an existing Class
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               className:
 *                 type: string
 *               section:
 *                 type: string
 *               classTeacher:
 *                 type: string
 *               principal:
 *                 type: string
 *               classCapacity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Class updated successfully
 *       403:
 *         description: Unauthorized access
 *       404:
 *         description: Class not found
 *       409:
 *         description: Class with same name and section already exists
 *       500:
 *         description: Internal server error
 */
router.put(
  "/updateClass",
  fetchUser,
  checkRole("superAdmin", "schoolAdmin"),
  validateQuery(updateClassSchema),
  validate(updateClassBodySchema),
  updateClass,
);
/**
 * @swagger
 * /class/classrooms:
 *   get:
 *     summary: Get all classes (filtered by role)
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: schoolId
 *         schema:
 *           type: string
 *         description: Optional for SuperAdmin
 *     responses:
 *       200:
 *         description: Classes fetched successfully
 *       500:
 *         description: Internal server error
 */
router.get(
  "/classrooms",
  fetchUser,
  checkRole("superAdmin", "schoolAdmin"),
  getClass,
);
/**
 * @swagger
 * /class/deleteClass:
 *   delete:
 *     summary: Delete a Class
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: classId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Class deleted successfully
 *       403:
 *         description: Unauthorized access
 *       404:
 *         description: Class not found
 *       500:
 *         description: Internal server error
 */
router.delete(
  "/deleteClass",
  fetchUser,
  checkRole("superAdmin", "schoolAdmin"),
  validateQuery(
    Joi.object({
      classId: Joi.string().hex().length(24).required(),
    }),
  ),
  deleteClass,
);
/**
 * @swagger
 * /class/studentClass:
 *   post:
 *     summary: Assign Student to Class
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - classId
 *               - studentId
 *             properties:
 *               classId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890abcd
 *               studentId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890efgh
 *     responses:
 *       201:
 *         description: Student added to class successfully
 *       400:
 *         description: Missing fields or class capacity reached
 *       403:
 *         description: Unauthorized or student not actively enrolled
 *       404:
 *         description: Class or Student not found
 *       409:
 *         description: Student already assigned to this class
 *       500:
 *         description: Internal server error
 */
router.post(
  "/studentClass",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin"),
  validate(classStudentAssocSchema),
  classStudentAssoc,
);
/**
 * @swagger
 * /class/class-change:
 *   put:
 *     summary: Change Student Class
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - newClassId
 *             properties:
 *               studentId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890abcd
 *               newClassId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890efgh
 *     responses:
 *       200:
 *         description: Student class changed successfully
 *       400:
 *         description: Student and Class must belong to same school
 *       403:
 *         description: Unauthorized
 *       404:
 *         description: Student or Class not found
 *       500:
 *         description: Internal server error
 */
router.put(
  "/class-change",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin"),
  validate(changeStudentClassSchema),
  changeStudentClass,
);
/**
 * @swagger
 * /class/school-transfer:
 *   put:
 *     summary: Transfer Student to Another School (SuperAdmin only)
 *     tags: [Class]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - newSchoolId
 *             properties:
 *               studentId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890abcd
 *               newSchoolId:
 *                 type: string
 *                 example: 64fa2c9e8a1234567890efgh
 *     responses:
 *       200:
 *         description: Student transferred successfully
 *       400:
 *         description: Already in same school
 *       403:
 *         description: Only SuperAdmin can transfer school
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */
router.put(
  "/school-transfer",
  fetchUser,
  checkRole("superAdmin"),
  validate(transferStudentSchoolSchema),
  transferStudentSchool,
);

module.exports = router;
