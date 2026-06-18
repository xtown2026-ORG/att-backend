import {
  getAttendanceAnalyticsService,
} from "../services/attendance.analytics.service.js";

/* =========================
   ATTENDANCE ANALYTICS (ADMIN)
========================= */
export const getAttendanceAnalytics = async (req, res, next) => {
  try {
    const result = await getAttendanceAnalyticsService({
      query: req.query,
    });

    res.json({ items: result });
  } catch (e) {
    next(e);
  }
};
