const router = require("express").Router();
const {
  registerAdmin,
  loginUser,
  createSchool,
  studentRegister,
  getStudent,
  updateStudent,
} = require("../controllers/userController");
const checkRole = require("../middleware/checkRole");
const fetchUser = require("../middleware/fetchUser");
const validate = require("../middleware/validate");
const { createSchoolSchema } = require("../validation/schoolValidator");
const { studentRegisterSchema } = require("../validation/studentValidator");
const { loginSchema,registerAdminSchema } = require("../validation/authValidator");


/**
 * @swagger
 * /user/registerAdmin:
 *   post:
 *     summary: Register SuperAdmin or SchoolAdmin
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [superAdmin, schoolAdmin]
 *               schoolId:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Missing required fields or schoolId required for SchoolAdmin
 *       404:
 *         description: School not found
 *       409:
 *         description: Email already exists
 *       500:
 *         description: Failed to create user or Internal server error
 */
router.post("/registerAdmin",validate(registerAdminSchema), registerAdmin);
/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: Login User or Student
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Email and password are required
 *       401:
 *         description: Invalid credentials
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.post("/login", validate(loginSchema), loginUser);
/**
 * @swagger
 * /user/school:
 *   post:
 *     summary: Create School (SuperAdmin only)
 *     tags: [School]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - schoolName
 *               - address
 *             properties:
 *               schoolName:
 *                 type: string
 *               address:
 *                 type: string
 *               contactNumber:
 *                 type: string
 *     responses:
 *       201:
 *         description: School created successfully
 *       400:
 *         description: School name and address are required
 *       409:
 *         description: School with this name already exists
 *       500:
 *         description: Failed to create school or Internal server error
 */
router.post(
  "/school",
  fetchUser,
  checkRole("superAdmin"),
  validate(createSchoolSchema),
  createSchool,
);
/**
 * @swagger
 * /user/getStudent:
 *   get:
 *     summary: Get Students (Filtered by School or Class)
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: schoolId
 *         schema:
 *           type: string
 *         description: Required for SuperAdmin
 *       - in: query
 *         name: classId
 *         schema:
 *           type: string
 *         description: Optional - filter students by class
 *     responses:
 *       200:
 *         description: Students fetched successfully
 *       400:
 *         description: schoolId is required
 *       500:
 *         description: Internal server error
 */
router.get(
  "/getStudent",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin"),
  getStudent,
);
/**
 * @swagger
 * /user/update-student:
 *   put:
 *     summary: Update Student (Admin or Self)
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: studentId
 *         schema:
 *           type: string
 *         description: Required for Admins. Not required for student self-update.
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *               contactNumber:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       400:
 *         description: studentId is required
 *       403:
 *         description: Unauthorized access
 *       404:
 *         description: Student not found
 *       409:
 *         description: Email already in use
 *       500:
 *         description: Internal server error
 */
router.put(
  "/update-student",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin", "student"),
  updateStudent,
);
/**
 * @swagger
 * /user/create-student:
 *   post:
 *     summary: Create Student (SchoolAdmin or SuperAdmin)
 *     tags: [Student]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               address:
 *                 type: string
 *               contactNumber:
 *                 type: string
 *               schoolId:
 *     type: string

 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: All fields are required
 *       409:
 *         description: Email already exists
 *       500:
 *         description: Failed to create student or Internal server error
 */
router.post(
  "/create-student",
  fetchUser,  checkRole("schoolAdmin", "superAdmin"),
  validate(studentRegisterSchema),
  studentRegister,
);

module.exports = router;
