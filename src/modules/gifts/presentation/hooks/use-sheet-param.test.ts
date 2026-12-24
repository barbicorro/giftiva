import { afterEach, expect, test, vi } from "vitest";

import { useSheetParam } from "./use-sheet-param";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

afterEach(() => vi.unstubAllGlobals());

test("se puede abrir más de una vez", () => {
  const shown: string[] = [];
  const marked = new WeakSet<object>();
  // Como el de Next: marca el estado, y si ya lo marcó no se entera del cambio.
  const pushState = (state: object, _: string, url: string) => {
    if (marked.has(state)) return;
    marked.add(state);
    shown.push(url);
  };
  vi.stubGlobal("window", { history: { pushState } });

  const sheet = useSheetParam("agregar");
  sheet.open();
  sheet.open();
  expect(shown).toEqual(["?agregar", "?agregar"]);
});
