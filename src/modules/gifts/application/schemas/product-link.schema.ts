import { z } from "zod";

import type { Result } from "@/core/result";
import { parseWith } from "@/core/validation";

import { BAD_LINK, link } from "./gift.schema";

const productLink = link.pipe(z.string(BAD_LINK));

/** Lo que manda `productQueryOptions`. */
export const parseProductLink = (params: URLSearchParams): Result<string> =>
  parseWith(productLink, params.get("url") ?? "");
