import { clamp, ease, element, mix, place } from "../motion.js";

const bitmaps = new Map();
/** Guarda pocas pantallas a la vez: todas juntas no entran en la memoria. */
async function bitmap(address) {
  if (!bitmaps.has(address)) {
    bitmaps.set(
      address,
      fetch(address).then(async (answer) =>
        createImageBitmap(await answer.blob()),
      ),
    );
    if (bitmaps.size > 14) {
      const [oldest, image] = bitmaps.entries().next().value;
      bitmaps.delete(oldest);
      (await image).close();
    }
  }
  return bitmaps.get(address);
}

/** El aire entre un título y el teléfono. */
export const PHONE_GAP = 116;

const STATUS_BAR = 47;

/** Un teléfono que pasa una grabación de la app. */
export function createPhone(parent, flow) {
  const root = element(
    parent,
    "phone",
    `<div class="screen"><canvas></canvas><div class="clock">9:41</div><div class="battery"></div><div class="island"></div><div class="touch"></div></div>`,
  );
  const canvas = root.querySelector("canvas");
  const touch = root.querySelector(".touch");
  const detail = 2.5;
  const unit = 612 / flow.screen.width;
  canvas.width = flow.screen.width * detail;
  canvas.height = (flow.screen.height + STATUS_BAR) * detail;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  let shown = "";

  return {
    root,
    async show(time) {
      const frame =
        flow.frames.findLast((one) => one.time <= time + 1e-6) ??
        flow.frames[0];
      if (frame.file !== shown) {
        shown = frame.file;
        pen.drawImage(
          await bitmap(`/takes/${flow.name}/${frame.file}`),
          0,
          STATUS_BAR * detail,
        );
        const [r, g, b] = pen.getImageData(
          4,
          STATUS_BAR * detail + 4,
          1,
          1,
        ).data;
        pen.fillStyle = `rgb(${r},${g},${b})`;
        pen.fillRect(0, 0, canvas.width, STATUS_BAR * detail + 1);
      }
      const press = flow.touches.findLast((one) => one.time - 0.22 <= time);
      const age = press ? time - press.time : 9;
      const visible =
        age < 0 ? clamp((age + 0.22) / 0.14) : 1 - clamp((age - 0.12) / 0.25);
      place(touch, {
        x: (press?.x ?? 0) * unit,
        y: ((press?.y ?? 0) + STATUS_BAR) * unit,
        scale:
          age < 0
            ? mix(1.7, 0.85, ease.out(clamp((age + 0.22) / 0.22)))
            : mix(0.85, 1.5, clamp(age / 0.35)),
        opacity: visible,
      });
    },
  };
}
