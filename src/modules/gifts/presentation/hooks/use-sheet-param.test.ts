import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { useSheetParam } from "./use-sheet-param";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const PAGE = "https://regaloteca.test/personas";

/** El historial del navegador, con lo que Next hace sobre él. */
function fakeWindow() {
  const marked = new WeakSet<object>();
  const location = { href: PAGE, pathname: "/personas" };
  const history = {
    state: null as { hasOpenedSheet?: boolean } | null,
    // Next marca el estado, y si ya lo marcó no se entera del cambio.
    pushState: vi.fn<(state: object, _: string, url: string) => void>(
      (state: object, _: string, url: string) => {
        if (marked.has(state)) return;
        marked.add(state);
        history.state = state;
        location.href = PAGE + url;
      },
    ),
    replaceState: vi.fn<History["replaceState"]>(),
    back: vi.fn<() => void>(() => {
      history.state = null;
      location.href = PAGE;
    }),
  };
  return { history, location };
}

let page: ReturnType<typeof fakeWindow>;

beforeEach(() => {
  page = fakeWindow();
  vi.stubGlobal("window", page);
});
afterEach(() => vi.unstubAllGlobals());

test("se puede abrir más de una vez", () => {
  const sheet = useSheetParam("agregar");
  for (let times = 0; times < 2; times++) {
    sheet.open();
    expect(page.location.href).toBe(`${PAGE}?agregar`);
    sheet.close();
    expect(page.location.href).toBe(PAGE);
  }
});

test("al guardar vuelve atrás, aunque Next haya borrado la marca", () => {
  const sheet = useSheetParam("agregar");
  sheet.open();
  page.history.state = {};
  sheet.close();
  expect(page.history.back).toHaveBeenCalledOnce();
  expect(page.history.replaceState).not.toHaveBeenCalled();
});

test("con un link directo se queda en la página", () => {
  page.location.href = `${PAGE}?nuevo`;
  useSheetParam("nuevo").close();
  expect(page.history.back).not.toHaveBeenCalled();
  expect(page.history.replaceState).toHaveBeenCalledWith(null, "", "/personas");
});
