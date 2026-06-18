import asyncHandler from "../shared/asyncHandler.js";
import AppError from "../shared/appError.js";
import {
  markAttendanceService,
  getAttendanceSummaryService,
  getPersonalAttendanceSummaryService,
} from "../services/attendance.summary.service.js";

/* =========================
   MARK ATTENDANCE
========================= */
export const markAttendance = asyncHandler(async (req, res) => {
  const result = await markAttendanceService({
    user: req.user,
    ...req.body,
  });

  res.status(201).json({
    success: true,
    message: result?.message || "Attendance marked successfully",
    saved: result?.saved ?? 0,
    skipped: result?.skipped ?? [],
  });
});

/* =========================
   ATTENDANCE SUMMARY (ADMIN)
========================= */
export const getAttendanceSummary = asyncHandler(async (req, res) => {
  const result = await getAttendanceSummaryService({
    query: req.query,
  });

  res.json({
    total: result.count,
    items: result.rows,
  });
});

/* =========================
   PERSONAL SUMMARY (EMPLOYEE)
========================= */
export const getPersonalAttendanceSummary = asyncHandler(async (req, res) => {
  const result = await getPersonalAttendanceSummaryService({
    user_id: req.user.id,
    query: req.query,
  });

  res.json({
    total: result.count,
    items: result.rows,
  });
});
