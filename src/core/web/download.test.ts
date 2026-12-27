import { MockAgent } from "undici";
import { expect, test } from "vitest";

import { download } from "./download";

const STORE = "https://tienda.com";
const OPTIONS = { maxBytes: 10, timeoutMs: 100, headers: {} };

function store() {
  const agent = new MockAgent();
  agent.disableNetConnect();
  return { agent, get: (path: string) => agent.get(STORE).intercept({ path }) };
}

const read = (path: string, agent: MockAgent) =>
  download(STORE + path, OPTIONS, agent);

test("sigue las redirecciones y dice dónde terminó", async () => {
  const { agent, get } = store();
  get("/corto").reply(302, "", { headers: { location: "/mate" } });
  get("/mate").reply(200, "hola", { headers: { "content-type": "text/html" } });

  const page = await read("/corto", agent);
  expect(page).toMatchObject({
    contentType: "text/html",
    url: `${STORE}/mate`,
  });
  expect(new TextDecoder().decode(page?.bytes)).toBe("hola");
});

test("lee justo hasta el tope", async () => {
  const { agent, get } = store();
  get("/justo").reply(200, "a".repeat(10));
  get("/grande").reply(200, "a".repeat(11));

  expect(await read("/justo", agent)).not.toBeNull();
  expect(await read("/grande", agent)).toBeNull();
});

test("si la tienda falla o no responde, es null", async () => {
  const { agent, get } = store();
  get("/404").reply(404, "nada");
  get("/lenta")
    .reply(200, "tarde")
    .delay(OPTIONS.timeoutMs * 2);
  get("/caida").replyWithError(new Error("caída"));

  expect(await read("/404", agent)).toBeNull();
  expect(await read("/caida", agent)).toBeNull();
  expect(await read("/lenta", agent)).toBeNull();
});
