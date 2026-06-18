import { User, Unit } from "../models/index.js";
import bcrypt from "bcrypt";
import AppError from "../shared/appError.js";

export const createUserService = async (data) => {
  const { name, username, password, role, unit_id } = data;
  
  const existing = await User.findOne({ where: { username } });
  if (existing) {
    throw new AppError("Username already exists", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  
  return await User.create({
    name,
    username,
    password: hashedPassword,
    role: role || "USER",
    unit_id: unit_id || null,
  });
};

export const getUserByIdService = async (id) => {
  const user = await User.findByPk(id, {
    attributes: { exclude: ["password"] },
    include: [{ model: Unit, as: "unit", attributes: ["unit_name"] }],
  });
  
  if (!user) {
    throw new AppError("User not found", 404);
  }
  
  return user;
};

export const updateUserService = async (id, data) => {
  const user = await User.findByPk(id);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  await user.update(data);
  return user;
};

export const resetPasswordService = async (id, newPassword) => {
  const user = await User.findByPk(id);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await user.update({ password: hashedPassword });
  return true;
};
