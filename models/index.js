import User from "./user.model.js";
import Unit from "./unit.model.js";
import Attendance from "./attendance.model.js";
import UnitTransfer from "./unitTransfer.model.js";

// User - Unit
User.belongsTo(Unit, { foreignKey: "unit_id", as: "unit" });
Unit.hasMany(User, { foreignKey: "unit_id", as: "employees" });

// Attendance - User
Attendance.belongsTo(User, { foreignKey: "user_id", as: "user" });
User.hasMany(Attendance, { foreignKey: "user_id", as: "attendances" });

// Attendance - Unit
Attendance.belongsTo(Unit, { foreignKey: "unit_id", as: "unit" });
Unit.hasMany(Attendance, { foreignKey: "unit_id", as: "attendances" });

// UnitTransfer - User
UnitTransfer.belongsTo(User, { foreignKey: "user_id", as: "user" });
User.hasMany(UnitTransfer, { foreignKey: "user_id", as: "transfers" });

// UnitTransfer - Unit (From/To)
UnitTransfer.belongsTo(Unit, { foreignKey: "from_unit", as: "previousUnit" });
UnitTransfer.belongsTo(Unit, { foreignKey: "to_unit", as: "newUnit" });

export { User, Unit, Attendance, UnitTransfer };
