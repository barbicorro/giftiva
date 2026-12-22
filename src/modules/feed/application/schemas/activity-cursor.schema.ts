import { z } from "zod";

import { parseWith } from "@/core/lib/forms/parse-form";
import { ok, type Result } from "@/core/lib/result";

import type { ActivityCursor } from "../../domain/activity.entity";

const INVALID = "Esa página no existe.";

const cursorSchema = z.object({
  createdAt: z.iso.datetime({ offset: true, error: INVALID }),
  id: z.guid(INVALID),
});

/** Sin parámetros es la primera página. */
export function parseActivityCursor(
  params: URLSearchParams,
): Result<ActivityCursor | null> {
  const createdAt = params.get("before");
  if (createdAt === null) return ok(null);
  return parseWith(cursorSchema, { createdAt, id: params.get("beforeId") });
}
