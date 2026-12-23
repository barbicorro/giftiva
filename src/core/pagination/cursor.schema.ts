import { z } from "zod";

import { ok, type Result } from "@/core/result";
import { parseWith } from "@/core/validation";

import type { Cursor } from "./page";

const INVALID = "Esa página no existe.";

const cursorSchema = z.object({
  createdAt: z.iso.datetime({ offset: true, error: INVALID }),
  id: z.guid(INVALID),
});

/** Sin parámetros es la primera página. */
export function parseCursor(params: URLSearchParams): Result<Cursor | null> {
  const createdAt = params.get("before");
  if (createdAt === null) return ok(null);
  return parseWith(cursorSchema, { createdAt, id: params.get("beforeId") });
}
