import { expect, test } from "vitest";

import { parseGiftsPage } from "./gifts-page.schema";

const ANA = "00000000-0000-4000-8000-00000000000a";
const BOOKS = "00000000-0000-4000-8000-0000000000b1";
const DATE = "2026-12-22T21:00:00+00:00";

const parse = (query: string) => parseGiftsPage(new URLSearchParams(query));

test("solo con el dueño, es la primera página sin filtros", () => {
  expect(parse(`ownerId=${ANA}`)).toEqual({
    ok: true,
    data: {
      ownerId: ANA,
      isReceived: false,
      search: "",
      categoryIds: [],
      before: null,
    },
  });
});

test("lee si es lo recibido, el texto, varias categorías y desde dónde seguir", () => {
  const cursor = new URLSearchParams({ before: DATE, beforeId: ANA });
  expect(
    parse(
      `ownerId=${ANA}&received=&search=mate&categoryId=${BOOKS}&categoryId=${ANA}&${cursor}`,
    ),
  ).toEqual({
    ok: true,
    data: {
      ownerId: ANA,
      isReceived: true,
      search: "mate",
      categoryIds: [BOOKS, ANA],
      before: { date: DATE, id: ANA },
    },
  });
});

test.each([
  "",
  "ownerId=ana",
  `ownerId=${ANA}&categoryId=x`,
  `ownerId=${ANA}&before=ayer`,
  `ownerId=${ANA}&search=${"a".repeat(201)}`,
])("rechaza %j", (query) => {
  expect(parse(query).ok).toBe(false);
});
