import { z } from "zod";

import { isMonthDay } from "@/core/calendar/calendar-date";

const INCOMPLETE = "Completá el día y el mes de tu cumpleaños.";
const BAD_DATE = "Esa fecha de cumpleaños no existe.";

/** El día y el mes, o ninguno de los dos. */
export const birthday = z
  .object({ day: z.string().trim(), month: z.string().trim() })
  .transform(({ day, month }, context) => {
    if (!day && !month) return null;
    const monthDay = { month: Number(month), day: Number(day) };
    if (day && month && isMonthDay(monthDay)) return monthDay;
    context.addIssue({
      code: "custom",
      message: day && month ? BAD_DATE : INCOMPLETE,
    });
    return z.NEVER;
  });
