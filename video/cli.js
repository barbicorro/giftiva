import { loadFilm } from "./engine/film.js";

const [command, name, moments] = process.argv.slice(2);

const COMMANDS = {
  async record() {
    const { record } = await import("./engine/capture/record.js");
    await record();
  },
  async preview() {
    const film = await loadFilm(name);
    const { preview } = await import("./engine/render/render.js");
    console.log(await preview(film, moments?.split(",").map(Number)));
  },
  async render() {
    const film = await loadFilm(name);
    const { render } = await import("./engine/render/render.js");
    console.log(await render(film));
  },
};

if (!COMMANDS[command])
  throw new Error(`Elegí un comando: ${Object.keys(COMMANDS).join(", ")}`);
await COMMANDS[command]();
