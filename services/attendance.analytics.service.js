import { Op, fn, col, literal } from "sequelize";
import Attendance from "../models/attendance.legacy.model.js";
import AppError from "../shared/appError.js";

/* =========================
   ATTENDANCE ANALYTICS (ADMIN)
========================= */
export const getAttendanceAnalyticsService = async ({
  query
}) => {
  const { from_date, to_date, employee_id } = query || {};

  const where = {};

  if (employee_id) where.employee_id = Number(employee_id);

  if (from_date || to_date) {
    where.date = {};
    if (from_date) where.date[Op.gte] = from_date;
    if (to_date) where.date[Op.lte] = to_date;
  }

  const stats = await Attendance.findAll({
    where,
    attributes: [
      "employee_id",
      [fn("COUNT", col("id")), "total_days"],
      [fn("SUM", literal(`CASE WHEN status = 'present' THEN 1 ELSE 0 END`)), "present_days"],
      [fn("SUM", literal(`CASE WHEN status = 'absent' THEN 1 ELSE 0 END`)), "absent_days"],
      [fn("SUM", literal(`CASE WHEN status = 'leave' THEN 1 ELSE 0 END`)), "leave_days"],
      [fn("SUM", literal(`CASE WHEN status = 'on_duty' THEN 1 ELSE 0 END`)), "on_duty_days"],
    ],
    group: ["employee_id"],
  });

  return stats.map((row) => {
    const total = Number(row.get("total_days"));
    const present = Number(row.get("present_days"));
    const onDuty = Number(row.get("on_duty_days"));

    return {
      employee_id: row.employee_id,
      total_days: total,
      present_days: present,
      on_duty_days: onDuty,
      absent_days: Number(row.get("absent_days")),
      leave_days: Number(row.get("leave_days")),
      attendance_percentage: total
        ? Number((((present + onDuty) / total) * 100).toFixed(2))
        : 0,
    };
  });
};
