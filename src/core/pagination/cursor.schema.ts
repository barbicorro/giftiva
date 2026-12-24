import { z } from "zod";

import { ok, type Result } from "@/core/result";
import { parseWith } from "@/core/validation";

import type { Cursor } from "./page";

const INVALID = "Esa página no existe.";

const cursorSchema = z.object({
  date: z.iso.datetime({ offset: true, error: INVALID }),
  id: z.guid(INVALID),
});

/** Sin parámetros es la primera página. */
export function parseCursor(params: URLSearchParams): Result<Cursor | null> {
  const date = params.get("before");
  if (date === null) return ok(null);
  return parseWith(cursorSchema, { date, id: params.get("beforeId") });
}
