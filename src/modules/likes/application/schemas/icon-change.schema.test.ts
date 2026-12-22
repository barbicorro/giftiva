import { expect, test } from "vitest";

import { parseIconChange } from "./icon-change.schema";

function form(change: string, upload?: File): FormData {
  const data = new FormData();
  data.set("icon_change", change);
  if (upload) data.set("icon", upload);
  return data;
}

test.each([
  ["", { kind: "keep" }],
  ["keep", { kind: "keep" }],
  ["remove", { kind: "remove" }],
  ["preset:gift-card", { kind: "preset", name: "gift-card" }],
])("lee %j", async (value, data) => {
  expect(await parseIconChange(form(value))).toEqual({ ok: true, data });
});

test.each([
  "preset:",
  "preset:../x",
  "preset:Book",
  `preset:${"a".repeat(41)}`,
  "image:a/b/c.jpg",
])("rechaza %j", async (value) => {
  expect((await parseIconChange(form(value))).ok).toBe(false);
});

test("sube una imagen propia", async () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const data = form("upload", new File([png], "icono.png"));
  expect(await parseIconChange(data)).toMatchObject({
    ok: true,
    data: { kind: "upload", image: { type: "image/png" } },
  });
});

test("subir algo que no es una imagen es un error", async () => {
  const data = form("upload", new File(["<svg/>"], "icono.svg"));
  expect((await parseIconChange(data)).ok).toBe(false);
});
