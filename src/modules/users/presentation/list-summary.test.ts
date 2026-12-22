import { describe, expect, test } from "vitest";

import { summaryOf } from "./list-summary";

describe("summaryOf", () => {
  test("invita a empezar cuando no hay nada", () => {
    expect(summaryOf(0, 0)).toBe("Lista para empezar");
  });

  test("distingue singular y plural", () => {
    expect(summaryOf(1, 2)).toBe("1 regalo y 2 gustos");
    expect(summaryOf(0, 1)).toBe("0 regalos y 1 gusto");
  });
});
