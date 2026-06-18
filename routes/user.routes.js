import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import {
  createUser,
  getUserProfile,
  getUsers,
  getAdminsCount,
  resetPassword,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.get("/", protect, allowRoles("SUPER_ADMIN", "ADMIN"), getUsers);
router.post("/", protect, allowRoles("ADMIN"), createUser);

// SUPER_ADMIN specific
router.get("/admins/count", protect, allowRoles("SUPER_ADMIN"), getAdminsCount);
router.post("/:id/reset-password", protect, allowRoles("SUPER_ADMIN"), resetPassword);

export default router;
