import { expect, test } from "vitest";

import { WRAP_COUNT, wrapOf } from "./wraps";

const key = (id: string) => JSON.stringify(wrapOf(id).style);

test("un regalo tiene siempre el mismo papel", () => {
  const id = crypto.randomUUID();
  expect(key(id)).toBe(key(id));
});

test("aparecen todos los papeles", () => {
  const seen = new Set<string>();
  for (let i = 0; i < 4000; i++) seen.add(key(`regalo-${i}`));
  expect(seen.size).toBe(WRAP_COUNT);
});
