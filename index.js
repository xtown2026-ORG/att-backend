import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import db from "./config/db.js";
import "./models/index.js"; // Initialize associations

import adminRoutes from './routes/attendance.admin.routes.js';
import analyticsRoutes from './routes/attendance.analytics.routes.js';
import summaryRoutes from './routes/attendance.summary.routes.js';

// New Modular Routes
import attendanceRoutes from "./routes/attendance.routes.js";
import userRoutes from "./routes/user.routes.js";
import unitRoutes from "./routes/unit.routes.js";
import { login } from "./controllers/user.controller.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Main Routes
app.post('/api/login', login);

// Legacy/Existing Routes
app.use('/api', adminRoutes);
app.use('/api', analyticsRoutes);
app.use('/api', summaryRoutes);

// New Structured Routes
app.use("/api/attendance", attendanceRoutes);
app.use("/api/users", userRoutes);
app.use("/api/units", unitRoutes);

// Error Handling Middleware (Centralized)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

// Sync Database and Start Server
db.sync({ alter: true }) // Update schema without dropping data (where possible)
  .then(() => {
    console.log("Database connected and synchronized");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

