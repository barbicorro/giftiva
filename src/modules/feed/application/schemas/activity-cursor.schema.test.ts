import { expect, test } from "vitest";

import { parseActivityCursor } from "./activity-cursor.schema";

const ID = "00000000-0000-4000-8000-00000000000a";
const DATE = "2026-12-22T21:00:00.123456+00:00";

const parse = (values: Record<string, string>) =>
  parseActivityCursor(new URLSearchParams(values));

test("sin parámetros es la primera página", () => {
  expect(parse({})).toEqual({ ok: true, data: null });
});

test("lee la fecha como la manda la base", () => {
  expect(parse({ before: DATE, beforeId: ID })).toEqual({
    ok: true,
    data: { createdAt: DATE, id: ID },
  });
});

test.each<Record<string, string>>([
  { before: DATE },
  { before: "ayer", beforeId: ID },
  { before: `${DATE},id.gt.0`, beforeId: ID },
  { before: DATE, beforeId: `${ID})` },
])("rechaza %j", (values) => {
  expect(parse(values).ok).toBe(false);
});
