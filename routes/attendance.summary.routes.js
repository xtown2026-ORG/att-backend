import express from "express";
import { protect } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";
import { validate } from "../middleware/validate.js";
import {
  markAttendanceSchema,
  attendanceSummarySchema,
} from "../models/attendance.summary.schema.js";
import {
  markAttendance,
  getAttendanceSummary,
  getPersonalAttendanceSummary,
} from "../controllers/attendance.summary.controller.js";

const router = express.Router();

/* =========================
   ATTENDANCE ROUTES
========================= */

// Mark Attendance (Admin/Manager)
router.post(
  "/attendance/mark",
  protect,
  allowRoles("admin", "super_admin"),
  validate(markAttendanceSchema),
  markAttendance
);

// Get All Attendance Summary (Admin)
router.get(
  "/attendance/summary",
  protect,
  allowRoles("admin", "super_admin"),
  validate(attendanceSummarySchema),
  getAttendanceSummary
);

// Get Personal Attendance (Employee)
router.get(
  "/attendance/personal",
  protect,
  allowRoles("user", "admin", "super_admin"),
  getPersonalAttendanceSummary
);

export default router;
