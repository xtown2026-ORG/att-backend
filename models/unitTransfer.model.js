import { DataTypes } from "sequelize";
import db from "../config/db.js";

const UnitTransfer = db.define("unitTransfer", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: "users", key: "id" },
  },
  from_unit: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "units", key: "id" },
  },
  to_unit: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "units", key: "id" },
  },
  transfer_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: "unit_transfers",
});

export default UnitTransfer;
