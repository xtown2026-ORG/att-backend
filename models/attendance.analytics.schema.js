import { z } from "zod";

export const attendanceAnalyticsQuerySchema = z.object({
  query: z.object({
    employee_id: z.string().optional(),
    from_date: z.string().optional(),
    to_date: z.string().optional(),
  }),
});
