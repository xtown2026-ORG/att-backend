import bcrypt from "bcrypt";
import db from "../config/db.js";
import { User, Unit } from "../models/index.js";

const seed = async () => {
  try {
    await db.sync({ force: true });
    console.log("Database synchronized for seeding...");

    // 1. Create Units
    const unit1 = await Unit.create({ unit_name: "Operations Unit", location: "Building A" });
    const unit2 = await Unit.create({ unit_name: "Support Unit", location: "Building B" });
    console.log("Units created.");

    // 2. Create Users
    const salt = await bcrypt.genSalt(10);
    const superAdminPassword = await bcrypt.hash("superadmin123", salt);
    const adminPassword = await bcrypt.hash("admin123", salt);

    await User.create({
      name: "Super Admin",
      username: "superadmin",
      password: superAdminPassword,
      role: "SUPER_ADMIN",
    });

    await User.create({
      name: "Admin User",
      username: "admin",
      password: 123,
      role: "ADMIN",
      unit_id: unit1.id,
    });

    console.log("Initial users seeded.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seed();
