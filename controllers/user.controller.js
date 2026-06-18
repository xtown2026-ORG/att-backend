import asyncHandler from "../shared/asyncHandler.js";
import jwt from "jsonwebtoken";
import {
  createUserService,
  getUserByIdService,
  updateUserService,
  resetPasswordService,
} from "../services/user.service.js";
import { User, Unit } from "../models/index.js";
import bcrypt from "bcrypt";
import AppError from "../shared/appError.js";

export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new AppError("Username and password are required", 400);
  }

  const user = await User.findOne({ where: { username } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError("Invalid username or password", 401);
  }

  if (!user.is_active) {
    throw new AppError("User account is deactivated", 401);
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || "fallback_secret",
    { expiresIn: "1d" }
  );

  res.json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  });
});


export const createUser = asyncHandler(async (req, res) => {
  const user = await createUserService(req.body);
  res.status(201).json({
    success: true,
    data: user,
  });
});

export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await getUserByIdService(req.user.id);
  res.json({
    success: true,
    data: user,
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password"] } });
  res.json({
    success: true,
    data: users,
  });
});

export const getAdminsCount = asyncHandler(async (req, res) => {
  const count = await User.count({ where: { role: "ADMIN" } });
  res.json({
    success: true,
    count,
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  await resetPasswordService(req.params.id, req.body.new_password);
  res.json({
    success: true,
    message: "Password reset successfully",
  });
});
