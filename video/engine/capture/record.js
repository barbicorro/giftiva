import { join } from "node:path";

import { FLOWS } from "../../app/flows.js";
import { launch } from "../browser.js";
import { TAKES } from "../paths.js";
import { Recorder } from "./recorder.js";
import { createWorld } from "./world.js";

const {
  APP_URL = "http://localhost:3000",
  NEXT_PUBLIC_SUPABASE_URL: url = "http://127.0.0.1:54321",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
} = process.env;

/** Graba todos los flujos de la app, en orden, en un mundo recién creado. */
export async function record() {
  if (!["127.0.0.1", "localhost"].includes(new URL(url).hostname))
    throw new Error(
      "Grabar crea cuentas, así que solo funciona con el Supabase local",
    );
  if (!key) throw new Error("Falta NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");

  const browser = await launch();
  try {
    const world = await createWorld(browser, { url, key });
    const phones = {};
    for (const [name, flow] of Object.entries(FLOWS)) {
      const { who, ready } = flow;
      phones[who] ??= await Recorder.openPhone(
        browser,
        APP_URL,
        world.people[who],
      );
      const page = phones[who];
      await page.goto(APP_URL + flow.path(world.people));
      await page.getByText(ready).filter({ visible: true }).first().waitFor();
      const app = new Recorder(page, join(TAKES, name));
      await app.start();
      try {
        await flow.play(app, world);
      } catch (error) {
        await page.screenshot({ path: join(app.folder, "error.png") });
        throw new Error(`Falló el flujo ${name}`, { cause: error });
      }
      const { duration, marks } = app.save();
      console.log(`${name}: ${duration.toFixed(1)} s`, marks);
    }
  } finally {
    await browser.close();
  }
}
