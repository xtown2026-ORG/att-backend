import { Unit, User, UnitTransfer } from "../models/index.js";
import db from "../config/db.js";
import AppError from "../shared/appError.js";

export const createUnitService = async (data) => {
  return await Unit.create(data);
};

export const getUnitsService = async () => {
  return await Unit.findAll();
};

export const transferUserService = async (data) => {
  const { user_id, to_unit, transfer_date, reason } = data;

  const t = await db.transaction();

  try {
    const user = await User.findByPk(user_id, { transaction: t });
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const from_unit = user.unit_id;
    if (from_unit === to_unit) {
      throw new AppError("User is already in this unit", 400);
    }

    // 1. Create transfer record
    await UnitTransfer.create({
      user_id,
      from_unit,
      to_unit,
      transfer_date: transfer_date || new Date(),
      reason: reason || "Unit Transfer",
    }, { transaction: t });

    // 2. Update user's unit
    await user.update({ unit_id: to_unit }, { transaction: t });

    await t.commit();
    return { success: true, message: "User transferred successfully" };
  } catch (error) {
    await t.rollback();
    throw error;
  }
};

export const getTransferHistoryService = async (user_id) => {
  return await UnitTransfer.findAll({
    where: { user_id },
    include: [
      { model: Unit, as: "previousUnit", attributes: ["unit_name"] },
      { model: Unit, as: "newUnit", attributes: ["unit_name"] },
    ],
    order: [["transfer_date", "DESC"]],
  });
};
