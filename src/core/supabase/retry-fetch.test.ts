import { expect, test, vi } from "vitest";

import { withClockSkewRetry } from "./retry-fetch";

const skew = () =>
  new Response(JSON.stringify({ code: "PGRST303" }), { status: 401 });

test("reintenta con un encabezado nuevo cuando el reloj está desfasado", async () => {
  const send = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(skew())
    .mockResolvedValueOnce(skew())
    .mockResolvedValueOnce(new Response("ok"));

  const response = await withClockSkewRetry(send)("https://x.co", {
    headers: { apikey: "k" },
  });

  expect(await response.text()).toBe("ok");
  const headers = send.mock.calls.map(([, init]) => new Headers(init?.headers));
  expect(headers.map((h) => h.get("x-regaloteca-retry"))).toEqual([
    null,
    "1",
    "2",
  ]);
  expect(headers.map((h) => h.get("apikey"))).toEqual(["k", "k", "k"]);
});

test("se rinde después de dos reintentos", async () => {
  const send = vi.fn<typeof fetch>().mockImplementation(async () => skew());
  const response = await withClockSkewRetry(send)("https://x.co");
  expect(response.status).toBe(401);
  expect(send).toHaveBeenCalledTimes(3);
});

test("no reintenta otros errores y deja leer la respuesta", async () => {
  const send = vi
    .fn<typeof fetch>()
    .mockResolvedValue(new Response('{"code":"OTRO"}', { status: 401 }));
  const response = await withClockSkewRetry(send)("https://x.co");
  expect(send).toHaveBeenCalledTimes(1);
  expect(await response.json()).toEqual({ code: "OTRO" });
});
