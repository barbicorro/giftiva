import sharp from "sharp";
import { MockAgent } from "undici";
import { expect, test } from "vitest";

import { createWebProductReader } from "./web-product.reader";

const STORE = "https://tienda.com";

function store() {
  const agent = new MockAgent();
  agent.disableNetConnect();
  return {
    get: (path: string) => agent.get(STORE).intercept({ path }),
    read: (path: string) => createWebProductReader(agent).read(STORE + path),
  };
}

const page = (type: string, photo: string) => `
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="Lámpara">
  <meta property="og:image" content="${photo}">`;

const jpeg = () =>
  sharp({ create: { width: 9, height: 9, channels: 3, background: "red" } })
    .jpeg()
    .toBuffer();

test("busca la foto desde donde terminó el link", async () => {
  const { get, read } = store();
  get("/corto").reply(302, "", { headers: { location: "/p/lampara" } });
  get("/p/lampara").reply(200, page("product", "foto.jpg"));
  get("/p/foto.jpg").reply(200, await jpeg());

  expect(await read("/corto")).toEqual({
    name: "Lámpara",
    price: null,
    photo: expect.stringMatching(/^data:image\/jpeg;base64,/),
  });
});

test("sin la foto queda lo demás", async () => {
  const { get, read } = store();
  get("/lampara").reply(200, page("product", "/foto.jpg"));
  get("/foto.jpg").reply(404, "");

  expect(await read("/lampara")).toMatchObject({
    name: "Lámpara",
    photo: null,
  });
});

test("null si no es un producto o no se puede leer", async () => {
  const { get, read } = store();
  get("/portada").reply(200, page("website", "/logo.png"));
  get("/caida").reply(500, "");

  expect(await read("/portada")).toBeNull();
  expect(await read("/caida")).toBeNull();
});
