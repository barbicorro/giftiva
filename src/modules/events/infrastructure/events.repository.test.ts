import { expect, test } from "vitest";

import { createTestClient, json } from "@/core/supabase/test-client";

import type { EventInput } from "../domain/event.entity";
import { createEventsRepository } from "./events.repository";

const INPUT: EventInput = {
  name: "Navidad",
  description: "En lo de Ana",
  date: "2026-12-25",
  isYearly: true,
  guestIds: ["beto"],
};
const ROW = {
  name: "Navidad",
  description: "En lo de Ana",
  date: "2026-12-25",
  is_yearly: true,
  guest_ids: ["beto"],
};

const setup = async (rows: object[] = [{ id: "7" }]) => {
  const { db, requests } = await createTestClient({
    signedIn: true,
    answer: () => json(rows),
  });
  return { events: createEventsRepository(db), requests };
};

test("lee cada evento con sus participantes", async () => {
  const { events } = await setup([
    { ...ROW, id: "7", owner_id: "ana", photo_path: "foto.jpg" },
  ]);
  expect(await events.findAll()).toEqual([
    { ...INPUT, id: "7", ownerId: "ana", photoPath: "foto.jpg" },
  ]);
});

test("crear y editar no dicen de quién es ni tocan la foto", async () => {
  const { events, requests } = await setup();
  await events.create(INPUT);
  await events.update("7", INPUT);
  expect(await requests[0].json()).toEqual(ROW);
  expect(await requests[1].json()).toEqual(ROW);
});

test.each(["nueva.jpg", null])("cambia la foto por %j", async (photoPath) => {
  const { events, requests } = await setup();
  await events.update("7", { ...INPUT, photoPath });
  expect(await requests[0].json()).toEqual({ ...ROW, photo_path: photoPath });
});

test("editar y borrar tocan solo el evento pedido", async () => {
  const { events, requests } = await setup();
  await events.update("7", INPUT);
  await events.delete("7");
  const seen = requests.map(({ method, url }) => [
    method,
    new URL(url).searchParams.get("id"),
  ]);
  expect(seen).toEqual([
    ["PATCH", "eq.7"],
    ["DELETE", "eq.7"],
  ]);
});

test("salirse nombra solo al evento", async () => {
  const { events, requests } = await setup();
  expect(await events.leave("7")).toEqual({ ok: true, data: null });
  expect(new URL(requests[0].url).pathname).toMatch(/leave_event$/);
  expect(await requests[0].json()).toEqual({ event: "7" });
});
