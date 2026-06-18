import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { createUnit, getUnits } from "../controllers/unit.controller.js";

const router = express.Router();

router.get("/", protect, allowRoles("SUPER_ADMIN", "ADMIN"), getUnits);
router.post("/", protect, allowRoles("ADMIN"), createUnit);

export default router;
