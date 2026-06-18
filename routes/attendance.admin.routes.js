import express from "express";
import { protect } from "../middleware/auth.js";
import { allowRoles } from "../middleware/role.js";

import {
  createAttendance,
  updateAttendance,
  deleteAttendance,
  getAttendance,
  getAdminCount,
  resetAdminPassword
} from "../controllers/attendance.admin.controller.js";

const router = express.Router();

/* =========================
   ATTENDANCE ROUTES
========================= */

// Create attendance (Admin only)
router.post(
  "/admin/attendance",
  protect,
  allowRoles("admin"),
  createAttendance
);

// View attendance (Admin only)
router.get(
  "/admin/attendance",
  protect,
  allowRoles("admin"),
  getAttendance
);

// View attendance summary (Admin, User)
// (Assuming summary uses the same service, or you can route it specifically)
router.get(
  "/admin/attendance/summary",
  protect,
  allowRoles("admin", "user"),
  getAttendance
);

// Update attendance (Admin, User)
router.put(
  "/admin/attendance/:id",
  protect,
  allowRoles("admin", "user"),
  updateAttendance
);

// Delete attendance (Admin only)
router.delete(
  "/admin/attendance/:id",
  protect,
  allowRoles("admin"),
  deleteAttendance
);

/* =========================
   SUPER_ADMIN ROUTES
========================= */

router.get(
  "/superadmin/admins/count",
  protect,
  allowRoles("super_admin"),
  getAdminCount
);

router.post(
  "/superadmin/admins/:id/reset-password",
  protect,
  allowRoles("super_admin"),
  resetAdminPassword
);

export default router;
