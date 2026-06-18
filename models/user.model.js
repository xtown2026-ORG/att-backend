import { DataTypes } from "sequelize";
import db from "../config/db.js";

const User = db.define("user", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("SUPER_ADMIN", "ADMIN", "USER"),
    defaultValue: "USER",
    allowNull: false,
  },
  unit_id: {
    type: DataTypes.INTEGER, // Linked to Unit model
    allowNull: true,
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "users",
});

export default User;
