import asyncHandler from "../shared/asyncHandler.js";
import AppError from "../shared/appError.js";
import User from "../users/user.model.js";
import bcrypt from "bcrypt";
import {
  createAdminAttendanceService,
  updateAdminAttendanceService,
  deleteAdminAttendanceService,
  getAdminAttendanceService
} from "../services/attendance.admin.service.js";

/* =========================
   CREATE ATTENDANCE (ADMIN)
========================= */
export const createAttendance = asyncHandler(async (req, res) => {
  const result = await createAdminAttendanceService({
    body: req.body,
    user: req.user
  });

  res.status(201).json({
    success: true,
    message: "Attendance entry created successfully",
    data: result
  });
});

/* =========================
   UPDATE ATTENDANCE (ADMIN/USER)
========================= */
export const updateAttendance = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  const result = await updateAdminAttendanceService({
    id,
    body: req.body,
    user: req.user
  });

  res.json({
    success: true,
    message: "Attendance entry updated successfully",
    data: result
  });
});

/* =========================
   DELETE ATTENDANCE (ADMIN)
========================= */
export const deleteAttendance = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await deleteAdminAttendanceService({
    id,
    user: req.user
  });

  res.json({
    success: true,
    message: "Attendance entry deleted successfully"
  });
});

/* =========================
   GET ALL ATTENDANCE (ADMIN)
========================= */
export const getAttendance = asyncHandler(async (req, res) => {
  const result = await getAdminAttendanceService({
    query: req.query,
    user: req.user
  });

  res.json({
    total: result.count,
    items: result.rows
  });
});

/* =========================
   GET ADMIN COUNT (SUPER_ADMIN)
========================= */
export const getAdminCount = asyncHandler(async (req, res) => {
  const count = await User.count({
    where: { role: "admin" }
  });

  res.json({
    success: true,
    count
  });
});

/* =========================
   RESET ADMIN PASSWORD (SUPER_ADMIN)
========================= */
export const resetAdminPassword = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { new_password } = req.body;

  if (!new_password) {
     throw new AppError("New password is required", 400);
  }

  const admin = await User.findOne({ where: { id, role: "admin" } });

  if (!admin) {
    throw new AppError("Admin user not found", 404);
  }

  // Handle password hashing properly based on project's auth logic
  const salt = await bcrypt.genSalt(10);
  admin.password = await bcrypt.hash(new_password, salt);
  
  await admin.save();

  res.json({
    success: true,
    message: "Admin password reset successfully"
  });
});
