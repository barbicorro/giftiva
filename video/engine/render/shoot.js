import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import { join } from "node:path";

import { buildKit } from "../art/kit.js";
import { launch } from "../browser.js";
import { serveStage } from "./server.js";

const SIZE = { width: 1080, height: 1920 };

/** Saca una foto del video en cada uno de estos segundos. */
export async function shoot(film, times, folder) {
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  // Un navegador por núcleo, y cada uno toma el próximo cuadro que falte.
  const browsers = await Promise.all(
    Array.from({ length: Math.min(cpus().length, times.length) }, launch),
  );
  const stage = await serveStage(await buildKit(film, browsers[0]));
  const queue = times.entries();
  const work = async (browser) => {
    const page = await browser.newPage({ viewport: SIZE });
    const failure = new Promise((_, reject) => {
      page.on("pageerror", reject);
    });
    await page.goto(stage.url);
    await Promise.race([failure, page.waitForFunction(() => window.ready)]);
    for (const [index, time] of queue) {
      await page.evaluate((at) => window.seek(at), time);
      const image = await page.screenshot({ type: "jpeg", quality: 96 });
      writeFileSync(
        join(folder, `${String(index).padStart(5, "0")}.jpg`),
        image,
      );
    }
  };
  try {
    await Promise.all(browsers.map(work));
  } finally {
    await Promise.all(browsers.map((browser) => browser.close()));
    stage.close();
  }
}
