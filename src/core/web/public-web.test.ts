import { fetch } from "undici";
import { expect, test } from "vitest";

import { publicWeb } from "./public-web";

test.each([
  "http://127.0.0.1/",
  "http://[::1]/",
  "http://localhost/",
  "http://169.254.169.254/latest/meta-data",
  "http://0x7f.1/",
  "http://8.8.8.8:8080/",
])("no se conecta a %s", async (url) => {
  await expect(fetch(url, { dispatcher: publicWeb })).rejects.toMatchObject({
    cause: { message: "Esa dirección no es pública" },
  });
});
