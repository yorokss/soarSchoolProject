const router = require("express").Router();
const {
  updateSchool,
  getSchool,
  deleteSchool,
} = require("../controllers/schoolController");
const checkRole = require("../middleware/checkRole");
const fetchUser = require("../middleware/fetchUser");
const validate = require("../middleware/validate");
const { updateSchoolSchema } = require("../validation/schoolValidator");


/**
 * @swagger
 * /school/update-school:
 *   put:
 *     summary: Update School (SuperAdmin or SchoolAdmin)
 *     tags: [School]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: schoolId
 *         schema:
 *           type: string
 *         description: Required only for SuperAdmin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               schoolName:
 *                 type: string
 *               address:
 *                 type: string
 *               contactNumber:
 *                 type: string
 *     responses:
 *       200:
 *         description: School updated successfully
 *       400:
 *         description: schoolId is required
 *       403:
 *         description: Unauthorized role
 *       404:
 *         description: School not found
 *       409:
 *         description: School name already in use
 *       500:
 *         description: Internal server error
 */

router.put(
  "/update-school",
  fetchUser,
  checkRole("schoolAdmin", "superAdmin"),
  validate(updateSchoolSchema),
  updateSchool,
);
/**
 * @swagger
 * /school/getSchool:
 *   get:
 *     summary: Get School (Role-based behavior)
 *     tags: [School]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: schoolId
 *         schema:
 *           type: string
 *         description: Optional for SuperAdmin. If not provided, returns all schools.
 *     responses:
 *       200:
 *         description: School(s) fetched successfully
 *       403:
 *         description: Unauthorized role
 *       404:
 *         description: School not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/getSchool",
  fetchUser,
  checkRole("superAdmin", "schoolAdmin"),
  getSchool,
);
/**
 * @swagger
 * /school/delete-school:
 *   delete:
 *     summary: Delete School (SuperAdmin or SchoolAdmin)
 *     tags: [School]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: schoolId
 *         schema:
 *           type: string
 *         description: Required for SuperAdmin. SchoolAdmin deletes their own school.
 *     responses:
 *       200:
 *         description: School deleted successfully
 *       400:
 *         description: schoolId is required
 *       403:
 *         description: Unauthorized role
 *       404:
 *         description: School not found
 *       500:
 *         description: Internal server error
 */
router.delete(
  "/delete-school",
  fetchUser,
  checkRole("superAdmin"),
  deleteSchool,
);

module.exports = router;
