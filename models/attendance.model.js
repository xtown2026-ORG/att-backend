import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Attendance = db.define("attendance", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: "users", key: "id" },
  },
  unit_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "units", key: "id" },
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("present", "absent", "od"),
    allowNull: false,
  },
  check_in: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  check_out: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  ot_hours: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    allowNull: false,
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  created_by: {
    type: DataTypes.UUID,
    allowNull: true,
  },
}, {
  tableName: "attendances",
  indexes: [
    {
      unique: true,
      fields: ["user_id", "date"],
    },
  ],
});

export default Attendance;
