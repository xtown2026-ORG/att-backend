import { DataTypes } from "sequelize";
import db from "../config/db.js";


const User = db.define("user", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("super_admin", "admin", "user"),
    defaultValue: "user",
    allowNull: false,
  }
}, {
  underscored: true,
  timestamps: true,
});

export default User;
