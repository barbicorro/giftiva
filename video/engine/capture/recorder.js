import { createHash } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Un iPhone común, con detalle de sobra para acercar la cámara. */
export const SCREEN = { width: 390, height: 844 };
const DETAIL = 2.5;
/** La app corre así de lenta mientras se graba y después se acelera. */
const SLOWDOWN = 14;

const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

/**
 * Graba la app real cuadro por cuadro. Con las animaciones en cámara lenta, una
 * captura cada tanto alcanza para verlas a 60 cuadros por segundo.
 */
export class Recorder {
  #frames = [];
  #touches = [];
  #keys = [];
  #marks = {};
  /** Segundos de película. */
  #time = 0;
  #last = "";

  constructor(page, folder) {
    this.page = page;
    this.folder = folder;
  }

  static async openPhone(browser, url, { email, password }) {
    const context = await browser.newContext({
      viewport: SCREEN,
      deviceScaleFactor: DETAIL,
      hasTouch: true,
      isMobile: true,
      locale: "es-AR",
      timezoneId: "America/Argentina/Buenos_Aires",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.goto(`${url}/login`);
    await page.fill("input[type=email]", email);
    await page.fill("input[type=password]", password);
    await page.keyboard.press("Enter");
    await page.waitForURL(`${url}/`);
    // Las esperas largas de la app también van lentas, o un aviso se iría antes.
    await context.addInitScript((slowdown) => {
      const wait = window.setTimeout.bind(window);
      window.setTimeout = (run, ms = 0, ...rest) =>
        wait(run, ms >= 100 ? ms * slowdown : ms, ...rest);
    }, SLOWDOWN);
    return page;
  }

  async start() {
    rmSync(this.folder, { recursive: true, force: true });
    mkdirSync(this.folder, { recursive: true });
    await this.page.waitForLoadState("networkidle");
    await this.page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images].filter(
        (image) => !image.complete && image.loading !== "lazy",
      );
      await Promise.all(images.map((image) => image.decode().catch(() => {})));
    });
    const session = await this.page.context().newCDPSession(this.page);
    await session.send("Animation.enable");
    await session.send("Animation.setPlaybackRate", {
      playbackRate: 1 / SLOWDOWN,
    });
    await this.#shoot();
  }

  async #shoot() {
    const image = await this.page.screenshot({ type: "jpeg", quality: 90 });
    const hash = createHash("sha1").update(image).digest("hex");
    if (hash === this.#last) return;
    this.#last = hash;
    const file = `${String(this.#frames.length).padStart(4, "0")}.jpg`;
    writeFileSync(join(this.folder, file), image);
    this.#frames.push({ time: this.#time, file });
  }

  /** Deja pasar estos segundos de película y filma lo que se mueva. */
  async film(seconds) {
    const start = this.#time;
    const began = performance.now();
    while (this.#time < start + seconds) {
      await this.#shoot();
      const elapsed = (performance.now() - began) / 1000 / SLOWDOWN;
      this.#time = Math.min(start + elapsed, start + seconds);
    }
    await this.#shoot();
  }

  /** Una pausa en la que nada cambia. No hace falta filmarla. */
  hold(seconds) {
    this.#time += seconds;
  }

  /** Un momento con nombre, para que la película lo encuentre. */
  mark(name) {
    this.#marks[name] = this.#time;
  }

  async tap(target, { film = 0.45 } = {}) {
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    this.#touches.push({
      time: this.#time,
      x: box.x + box.width / 2,
      y: box.y + box.height / 2,
    });
    this.hold(0.12);
    await target.tap();
    await this.film(film);
  }

  async type(target, text, { speed = 0.045 } = {}) {
    await target.focus();
    for (const letter of text) {
      await this.page.keyboard.type(letter);
      this.#keys.push(this.#time);
      await this.#shoot();
      this.hold(speed);
    }
  }

  async scroll(distance, seconds = 0.6, scroller = null) {
    const steps = Math.round(seconds * 60);
    const from = await this.page.evaluate(
      (selector) =>
        (selector
          ? document.querySelector(selector)
          : document.scrollingElement
        ).scrollTop,
      scroller,
    );
    for (let step = 1; step <= steps; step++) {
      await this.page.evaluate(
        ([selector, top]) => {
          const element = selector
            ? document.querySelector(selector)
            : document.scrollingElement;
          element.scrollTo({ top, behavior: "instant" });
        },
        [scroller, from + distance * ease(step / steps)],
      );
      this.hold(1 / 60);
      await this.#shoot();
    }
  }

  save() {
    const flow = {
      screen: SCREEN,
      duration: this.#time,
      frames: this.#frames,
      touches: this.#touches,
      keys: this.#keys,
      marks: this.#marks,
    };
    writeFileSync(join(this.folder, "flow.json"), JSON.stringify(flow));
    return flow;
  }
}
