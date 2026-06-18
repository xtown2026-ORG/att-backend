import { Op } from "sequelize";
import Attendance from "../models/attendance.legacy.model.js";
import User from "../users/user.model.js";
import AppError from "../shared/appError.js";
import { getPagination } from "../shared/utils/pagination.js";

/* =========================
   MARK ATTENDANCE (USER/ADMIN)
========================= */
export const markAttendanceService = async ({
  user,
  records, // [{ employee_id, status, date }]
}) => {
  let saved = 0;
  const skipped = [];

  for (const { employee_id, status, date } of records || []) {
    const rawId = Number(employee_id);
    const attendanceDate = date || new Date();

    if (!rawId) {
      skipped.push(employee_id);
      continue;
    }

    try {
      await Attendance.upsert({
        employee_id: rawId,
        date: attendanceDate,
        status,
        marked_by: user.id,
      });
      saved += 1;
    } catch (err) {
      skipped.push(employee_id);
    }
  }

  if (saved === 0) {
    throw new AppError("No valid records to save", 400);
  }

  return {
    message: "Attendance marked successfully",
    saved,
    skipped,
  };
};

/* =========================
   ATTENDANCE SUMMARY (ADMIN)
======================== */
export const getAttendanceSummaryService = async ({
  query,
}) => {
  const { limit, offset } = getPagination(query);
  const { from_date, to_date, employee_id } = query || {};

  const where = {};
  if (employee_id) where.employee_id = Number(employee_id);

  if (from_date || to_date) {
    where.date = {};
    if (from_date) where.date[Op.gte] = from_date;
    if (to_date) where.date[Op.lte] = to_date;
  }

  return Attendance.findAndCountAll({
    where,
    include: [
      {
        model: User,
        attributes: ["id", "name"],
      },
    ],
    limit,
    offset,
    order: [["date", "DESC"], ["created_at", "DESC"]],
  });
};

/* =========================
   EMPLOYEE: PERSONAL SUMMARY
========================= */
export const getPersonalAttendanceSummaryService = async ({
  user_id,
  query,
}) => {
  const { limit, offset } = getPagination(query);
  const { from_date, to_date } = query || {};

  const where = { employee_id: user_id };

  if (from_date || to_date) {
    where.date = {};
    if (from_date) where.date[Op.gte] = from_date;
    if (to_date) where.date[Op.lte] = to_date;
  }

  return Attendance.findAndCountAll({
    where,
    limit,
    offset,
    order: [["date", "DESC"]],
  });
};
