import express from "express";
import { protect } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";
import { validate } from "../middleware/validate.js";

import { attendanceAnalyticsQuerySchema } from "../models/attendance.analytics.schema.js";
import {
  getAttendanceAnalytics,
} from "../controllers/attendance.analytics.controller.js";

const router = express.Router();

/* =========================
   ATTENDANCE ANALYTICS
========================= */
router.get(
  "/attendance/analytics",
  protect,
  allowRoles("admin", "super_admin"),
  validate(attendanceAnalyticsQuerySchema),
  getAttendanceAnalytics
);

export default router;
