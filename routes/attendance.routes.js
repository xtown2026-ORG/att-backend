import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import {
  markAttendance,
  getAttendance,
  updateAttendance,
  deleteAttendance,
  transferUser,
} from "../controllers/attendance.controller.js";

const router = express.Router();

// Attendance routes
router.post("/mark", protect, allowRoles("ADMIN", "USER"), markAttendance);
router.get("/", protect, allowRoles("SUPER_ADMIN", "ADMIN", "USER"), getAttendance);
router.put("/:id", protect, allowRoles("ADMIN", "USER"), updateAttendance);
router.delete("/:id", protect, allowRoles("ADMIN"), deleteAttendance);

// Unit Transfer
router.post("/transfer", protect, allowRoles("ADMIN"), transferUser);

export default router;
