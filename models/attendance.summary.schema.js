import { z } from "zod";

const attendanceStatus = z.enum(["present", "absent", "leave", "on_duty", "ot", "unit_transfer"]);

const attendanceRecordSchema = z.preprocess((value) => {
  if (!value || typeof value !== "object") return value;

  const row = value;
  const normalized = {
    ...row,
    employee_id: row.employee_id ?? row.student_id ?? row.id,
  };

  if (normalized.status == null && typeof row.present === "boolean") {
    normalized.status = row.present ? "present" : "absent";
  } else if (normalized.status != null) {
    normalized.status = String(normalized.status).trim().toLowerCase().replace(/\s+/g, "_");
  }

  return normalized;
}, z.object({
  employee_id: z.coerce.number().int().positive(),
  status: attendanceStatus,
  date: z.string().optional()
}));

export const markAttendanceSchema = z.preprocess((value) => {
  if (!value || typeof value !== "object") return value;

  const payload = value;
  return {
    ...payload,
    records: payload.records ?? payload.attendance ?? payload.details,
  };
}, z.object({
  records: z.array(attendanceRecordSchema).min(1),
}));

export const attendanceSummarySchema = z.object({
  query: z.object({
    employee_id: z.string().optional(),
    from_date: z.string().optional(),
    to_date: z.string().optional(),
    limit: z.string().optional(),
    offset: z.string().optional(),
  }),
});
