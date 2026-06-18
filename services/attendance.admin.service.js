import { Op } from "sequelize";
import Attendance from "../models/attendance.legacy.model.js";
import User from "../users/user.model.js";
import AppError from "../shared/appError.js";
import { getPagination } from "../shared/utils/pagination.js";

/* =========================
   CREATE ATTENDANCE (ADMIN)
========================= */
export const createAdminAttendanceService = async ({ body, user }) => {
  const { employee_id, date, status, ot_minutes, unit, unit_transfer_to, note } = body;

  const newEntry = await Attendance.create({
    employee_id,
    date,
    status,
    ot_minutes: ot_minutes || null,
    unit: unit || null,
    unit_transfer_to: unit_transfer_to || null,
    note: note || null,
    marked_by: user.id
  });

  return newEntry;
};

/* =========================
   UPDATE ATTENDANCE (ADMIN/USER)
========================= */
export const updateAdminAttendanceService = async ({ id, body, user }) => {
  const record = await Attendance.findByPk(id);
  
  if (!record) {
    throw new AppError("Attendance record not found", 404);
  }

  // RBAC Ownership Check for USER role
  if (user.role === "user" && String(record.marked_by) !== String(user.id)) {
    throw new AppError("Forbidden: You can only edit attendance records you created", 403);
  }

  const { status, ot_minutes, unit, unit_transfer_to, note } = body;

  await record.update({
    status: status || record.status,
    ot_minutes: ot_minutes !== undefined ? ot_minutes : record.ot_minutes,
    unit: unit !== undefined ? unit : record.unit,
    unit_transfer_to: unit_transfer_to !== undefined ? unit_transfer_to : record.unit_transfer_to,
    note: note !== undefined ? note : record.note
  });

  return record;
};

/* =========================
   DELETE ATTENDANCE (ADMIN)
========================= */
export const deleteAdminAttendanceService = async ({ id, user }) => {
  const record = await Attendance.findByPk(id);
  
  if (!record) {
    throw new AppError("Attendance record not found", 404);
  }

  await record.destroy();
  return true;
};

/* =========================
   GET ALL ATTENDANCE (ADMIN)
========================= */
export const getAdminAttendanceService = async ({ query, user }) => {
  const { limit, offset } = getPagination(query);
  const { from_date, to_date, employee_id, status } = query || {};

  const where = {};
  
  if (employee_id) where.employee_id = Number(employee_id);
  if (status) where.status = status;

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
         as: "employee", // Note: Ensure to define as association in future model setup if needed
         attributes: ["id", "name"],
         required: false
      }
    ],
    limit,
    offset,
    order: [["date", "DESC"], ["created_at", "DESC"]],
  });
};
