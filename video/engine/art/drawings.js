import { createRequire } from "node:module";

const set = createRequire(import.meta.url)(
  "@iconify-json/fluent-emoji/icons.json",
);

/** Un dibujo de Fluent Emoji, de Microsoft y con licencia MIT. */
export function drawing(name) {
  const icon = set.icons[name];
  if (!icon) throw new Error(`No existe el dibujo ${name}.`);
  const width = icon.width ?? set.width ?? 32;
  const height = icon.height ?? set.height ?? 32;
  // Cada copia lleva sus propios id, o los degradados se pisan entre dibujos.
  const body = icon.body.replaceAll(
    /(id="|url\(#|href="#)([^")]+)/g,
    `$1${name}-$2`,
  );
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="100%">${body}</svg>`;
}

const portrait = (name, color) =>
  `<div style="width:512px;height:512px;background:${color};display:grid;place-items:end center"><div style="width:400px;height:400px;margin-bottom:22px">${drawing(name)}</div></div>`;

const product = (name, [light, dark]) =>
  `<div style="width:1200px;height:900px;background:radial-gradient(circle at 50% 35%,${light},${dark});display:grid;place-items:center;position:relative">
    <div style="position:absolute;bottom:110px;width:460px;height:50px;border-radius:50%;background:#2b1b5240;filter:blur(22px)"></div>
    <div style="width:560px;height:560px;position:relative">${drawing(name)}</div></div>`;

/** Las fotos de la historia, dibujadas para no usar imágenes de nadie. */
export async function drawPhotos(browser, wanted) {
  const page = await browser.newPage();
  const photos = {};
  for (const [name, { kind, art, color }] of Object.entries(wanted)) {
    const isPerson = kind === "person";
    await page.setViewportSize(
      isPerson ? { width: 512, height: 512 } : { width: 1200, height: 900 },
    );
    await page.setContent(
      `<body style="margin:0">${isPerson ? portrait(art, color) : product(art, color)}`,
    );
    photos[name] = await page.screenshot({ type: "jpeg", quality: 92 });
  }
  await page.close();
  return photos;
}
