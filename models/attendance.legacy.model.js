import { DataTypes } from "sequelize";
import db from "../config/db.js";
import User from "../users/user.model.js";

const Attendance = db.define("attendance", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  },

  // Linked directly to the employee (User)
  employee_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    references: { model: "users", key: "id" },
  },

  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("present", "absent", "leave", "on_duty", "ot", "unit_transfer"),
    allowNull: false,
  },

  ot_minutes: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },

  unit: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },

  unit_transfer_to: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },

  note: {
    type: DataTypes.TEXT,
    allowNull: true,
  },

  marked_by: {
    type: DataTypes.BIGINT, // user_id of the person who marked it
    allowNull: false,
    references: { model: "users", key: "id" },
  },
}, {
  tableName: "attendances",
  underscored: true,
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ["employee_id", "date"], // One record per employee per day
    },
    { fields: ["date"] },
    { fields: ["employee_id"] },
    { fields: ["status"] },
  ],
});

// Associations
Attendance.belongsTo(User, { foreignKey: "employee_id", as: "employee" });
Attendance.belongsTo(User, { foreignKey: "marked_by", as: "marker" });

export default Attendance;
