import { follow, mix, place, span } from "../motion.js";
import { createPhone, PHONE_GAP } from "../parts/phone.js";
import { createTitle, createVeil } from "../parts/title.js";

const STILL = [{ at: 0, zoom: 1, y: 0 }];

/** Un teléfono que muestra un flujo, con una cámara que lo sigue. */
export default {
  build(root, scene, { color, takes }) {
    const { clip, camera = STILL } = scene;
    const title = createTitle(root, scene.title, { ink: color(scene.ink) });
    const device = createPhone(root, takes[clip.flow]);
    createVeil(root, color(scene.background), title);

    return async (t) => {
      title.draw(t);
      const enter = span(t, -0.12, 0.75);
      const zoom = follow(camera, t, "zoom");
      place(device.root, {
        y:
          mix(1900, title.bottom + PHONE_GAP, enter) -
          follow(camera, t, "y") * zoom,
        scale: zoom * mix(0.86, 1, enter),
        extra: `perspective(2400px) rotateX(${mix(38, 0, enter)}deg) rotateY(${mix(-22, 0, enter) + Math.sin(t * 1.1) * 2.2}deg)`,
      });
      await device.show(clip.from + Math.max(0, t) * clip.speed);
    };
  },

  /** Suena lo que se tocó y se escribió cuando se grabó. */
  sounds(fx, { clip, length }, takes) {
    const { touches, keys, marks } = takes[clip.flow];
    const heard = (times) =>
      times
        .map((time) => (time - clip.from) / clip.speed)
        .filter((time) => time >= 0 && time < length);
    for (const time of heard(touches.map((touch) => touch.time)))
      fx.tap(time, 0.4);
    for (const time of heard(keys)) fx.key(time, 0.2);
    if (marks.done)
      for (const time of heard([marks.done])) fx.chime(time, [81, 86, 90], 0.2);
  },
};
