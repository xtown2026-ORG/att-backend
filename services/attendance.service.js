import { Attendance, User } from "../models/index.js";
import { Op } from "sequelize";
import AppError from "../shared/appError.js";

const SHIFT_END_HOUR = 18; // 6 PM

export const calculateOTHours = (checkOutTime) => {
  if (!checkOutTime) return 0;
  
  const checkOut = new Date(checkOutTime);
  const shiftEnd = new Date(checkOut);
  shiftEnd.setHours(SHIFT_END_HOUR, 0, 0, 0);

  if (checkOut > shiftEnd) {
    const diffMs = checkOut - shiftEnd;
    return Number((diffMs / (1000 * 60 * 60)).toFixed(2));
  }
  
  return 0;
};

export const markAttendanceService = async (data, creatorId) => {
  const { user_id, date, status, check_in, check_out, remarks, unit_id } = data;

  // 1. Duplicate check
  const existing = await Attendance.findOne({ where: { user_id, date } });
  if (existing) {
    throw new AppError("Attendance already marked for this user on this date", 400);
  }

  // 2. OT Calculation
  const ot_hours = calculateOTHours(check_out);

  // 3. Create entry
  const entry = await Attendance.create({
    user_id,
    unit_id,
    date,
    status,
    check_in: check_in || null,
    check_out: check_out || null,
    ot_hours,
    remarks: remarks || null,
    created_by: creatorId,
  });

  return entry;
};

export const getAttendanceService = async (filters) => {
  const { date, user_id, unit_id } = filters;
  const where = {};
  
  if (date) where.date = date;
  if (user_id) where.user_id = user_id;
  if (unit_id) where.unit_id = unit_id;

  return await Attendance.findAll({
    where,
    include: [
      { model: User, as: "user", attributes: ["id", "name", "email", "role"] },
    ],
    order: [["date", "DESC"]],
  });
};

export const updateAttendanceService = async (id, data) => {
  const record = await Attendance.findByPk(id);
  if (!record) {
    throw new AppError("Attendance record not found", 404);
  }

  const { status, check_in, check_out, remarks } = data;
  
  const updateData = {
    status: status || record.status,
    check_in: check_in || record.check_in,
    check_out: check_out || record.check_out,
    remarks: remarks !== undefined ? remarks : record.remarks,
  };

  if (check_out) {
    updateData.ot_hours = calculateOTHours(check_out);
  }

  await record.update(updateData);
  return record;
};

export const deleteAttendanceService = async (id) => {
  const record = await Attendance.findByPk(id);
  if (!record) {
    throw new AppError("Attendance record not found", 404);
  }
  await record.destroy();
  return true;
};
