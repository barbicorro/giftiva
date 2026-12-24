# Videos

The videos of the app are made with code. A new video is one file with its scenes, and everything else is shared: the recordings of the real app, the scenes, the music, the sound effects and the render. When the app changes, record it again and every video is up to date.

They are vertical, 1080 by 1920 at 60 frames per second, and at the volume that social networks use.

## Set up

You need Docker, `ffmpeg`, `fluidsynth` and the free sound bank FluidR3. On Ubuntu they are the packages `ffmpeg`, `fluidsynth` and `fluid-soundfont-gm`. On another system, set `SOUNDFONT` to the path of the sound bank.

Install the packages of the app and then the ones of the video, which are separate so the app does not carry them.

```bash
pnpm install
cd video
pnpm install
pnpm exec playwright install chromium
```

## Make a video

| Command, inside `video/` | What it does |
| --- | --- |
| `pnpm record` | Records the flows of the app. Do it once, and again when the app changes |
| `pnpm preview lanzamiento` | Saves a sheet with an image of every half second, in a few seconds |
| `pnpm preview lanzamiento 8.5,12` | The same, only for those seconds |
| `pnpm render lanzamiento` | Makes `video/out/lanzamiento.mp4` with its music |

To record, start the local Supabase and the app with `pnpm build` and `pnpm start`, as the [README](../README.md#run-it-locally) explains, and set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the key in `.env.local`. If the app is not on port 3000, set `APP_URL` too. It creates new accounts each time, so it only works with a local Supabase.

## Add a video

Copy one of the files in `video/films/` and change its scenes. The name of the file is the name of the video. A scene says its type, how long it lasts, its texts and its music, and the next one starts where it ends.

| Type | What it shows |
| --- | --- |
| `years` | A gift per second, always the same one, and then a rain of them |
| `chat` | The messages of some friends about a person |
| `phone` | A recording of the app, with a camera that gets closer |
| `phones` | Two phones side by side, with what each person sees |
| `features` | One screen after another, one on each beat |
| `birthday` | A gift that opens while everyone celebrates |
| `logo` | The logo, with a line to present the app or a call to action and an `address` to close |

Colors come from the papers of the app, such as `azul.paper` or `frambuesa.soft`. Drawings such as `camera` or `socks` are names of [Fluent Emoji](https://icon-sets.iconify.design/fluent-emoji/). The texts follow the same rules as the ones of the app.

The music has 120 beats per minute, so cuts on every half second land on a beat. Each scene picks a style (`tiptoe`, `hit`, `musicbox`, `epic` or `finale`) and its chords, and can add a melody. The sounds of taps and keys come from the recording. If you move a scene, its music and its sounds move with it.

## Add something to the engine

| To add | Change |
| --- | --- |
| A flow of the app | `video/app/flows.js`, with the steps `tap`, `type`, `scroll`, `film` and `hold` |
| People, gifts or events | `video/app/world.js` |
| A type of scene | A file in `video/engine/stage/scenes/` with its drawing and its sounds, and its name in `index.js` |
| A style of music | A function in `video/engine/sound/styles.js` |
| An instrument | `INSTRUMENTS` in `video/engine/sound/orchestra.js` |

Scenes reuse the pieces in `video/engine/stage/parts/`, such as the phone, the title, the gift box and the confetti. The logo, the papers and the bows are the components of the app, so they are never drawn twice.

## Licenses

The music is original. The drawings are Fluent Emoji by Microsoft, with the MIT license, and the fonts are open. There are no photos of real people or products.
