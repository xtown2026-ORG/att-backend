import jwt from "jsonwebtoken";
import { User } from "../models/index.js";
import AppError from "../shared/appError.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new AppError("Not authorized to access this route", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    
    req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] }
    });

    if (!req.user) {
        return next(new AppError("The user belonging to this token no longer exists", 401));
    }

    if (!req.user.is_active) {
        return next(new AppError("User account is deactivated", 401));
    }

    next();
  } catch (error) {
    return next(new AppError("Invalid or expired token", 401));
  }
};
