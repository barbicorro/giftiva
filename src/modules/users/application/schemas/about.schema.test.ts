import { describe, expect, test } from "vitest";

import { parseAbout } from "./about.schema";

const parse = (about: string) => {
  const form = new FormData();
  form.set("about", about);
  return parseAbout(form);
};

describe("parseAbout", () => {
  test("vacío borra el párrafo", () => {
    expect(parse("  ")).toEqual({ ok: true, data: { about: null } });
  });

  test("respeta el límite de 1000", () => {
    expect(parse("a".repeat(1000)).ok).toBe(true);
    expect(parse("a".repeat(1001)).ok).toBe(false);
  });
});
