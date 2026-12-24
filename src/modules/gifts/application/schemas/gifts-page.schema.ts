import { z } from "zod";

import { parseCursor } from "@/core/pagination/cursor.schema";
import { ok, type Result } from "@/core/result";
import { parseWith } from "@/core/validation";
import { SEARCH_MAX_LENGTH } from "@/shared/search/normalize-text";

import type { ListGiftsInput } from "../queries/list-gifts.query";

const INVALID = "Esa búsqueda no es válida.";

const filterSchema = z.object({
  ownerId: z.guid(INVALID),
  search: z.string().max(SEARCH_MAX_LENGTH, INVALID),
  categoryIds: z.array(z.guid(INVALID)),
});

/** Lo que manda `giftsQueryOptions`. */
export function parseGiftsPage(
  params: URLSearchParams,
): Result<ListGiftsInput> {
  const filter = parseWith(filterSchema, {
    ownerId: params.get("ownerId"),
    search: params.get("search") ?? "",
    categoryIds: params.getAll("categoryId"),
  });
  if (!filter.ok) return filter;
  const before = parseCursor(params);
  if (!before.ok) return before;
  return ok({
    ...filter.data,
    isReceived: params.has("received"),
    before: before.data,
  });
}
