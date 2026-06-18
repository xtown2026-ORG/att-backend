import asyncHandler from "../shared/asyncHandler.js";
import {
  markAttendanceService,
  getAttendanceService,
  updateAttendanceService,
  deleteAttendanceService,
} from "../services/attendance.service.js";
import { transferUserService } from "../services/unit.service.js";

export const markAttendance = asyncHandler(async (req, res) => {
  const result = await markAttendanceService(req.body, req.user.id);
  res.status(201).json({
    success: true,
    data: result,
  });
});

export const getAttendance = asyncHandler(async (req, res) => {
  const result = await getAttendanceService(req.query);
  res.json({
    success: true,
    data: result,
  });
});

export const updateAttendance = asyncHandler(async (req, res) => {
  const result = await updateAttendanceService(req.params.id, req.body);
  res.json({
    success: true,
    data: result,
  });
});

export const deleteAttendance = asyncHandler(async (req, res) => {
  await deleteAttendanceService(req.params.id);
  res.json({
    success: true,
    message: "Attendance record deleted successfully",
  });
});

export const transferUser = asyncHandler(async (req, res) => {
  const result = await transferUserService(req.body);
  res.json({
    success: true,
    ...result,
  });
});
