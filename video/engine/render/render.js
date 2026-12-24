import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { OUT } from "../paths.js";
import { buildSoundtrack } from "../sound/soundtrack.js";
import { shoot } from "./shoot.js";

const FPS = 60;

const ffmpeg = (...args) =>
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args.map(String)], {
    stdio: "inherit",
  });

function openFolder({ name }) {
  const folder = join(OUT, name);
  mkdirSync(folder, { recursive: true });
  return folder;
}

/** Una hoja con momentos del video, para mirarlo sin esperar el render. */
export async function preview(film, times) {
  const folder = openFolder(film);
  const moments =
    times ?? Array.from({ length: film.length * 2 }, (_, i) => i / 2 + 0.25);
  const stills = join(folder, "stills");
  await shoot(film, moments, stills);
  const columns = Math.min(10, moments.length);
  const rows = Math.ceil(moments.length / columns);
  const sheet = join(folder, "preview.jpg");
  ffmpeg(
    "-i",
    join(stills, "%05d.jpg"),
    "-vf",
    `scale=270:-1,tile=${columns}x${rows}`,
    "-frames:v",
    1,
    "-q:v",
    3,
    sheet,
  );
  return sheet;
}

export async function render(film) {
  const folder = openFolder(film);
  const music = await buildSoundtrack(film, folder);
  const frames = join(folder, "frames");
  await shoot(
    film,
    Array.from({ length: Math.round(film.length * FPS) }, (_, i) => i / FPS),
    frames,
  );
  const video = join(OUT, `${film.name}.mp4`);
  const color = [
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
  ];
  ffmpeg(
    "-framerate",
    FPS,
    "-i",
    join(frames, "%05d.jpg"),
    "-i",
    music,
    "-vf",
    "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    18,
    ...color,
    "-c:a",
    "aac",
    "-b:a",
    "256k",
    "-t",
    film.length,
    "-movflags",
    "+faststart",
    video,
  );
  return video;
}
