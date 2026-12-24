import { ease, element, mix, place, span } from "../motion.js";
import { createPhone } from "../parts/phone.js";
import { createTitle } from "../parts/title.js";

const saysAt = (index) => 1 + index / 2;

/** Dos teléfonos lado a lado, con lo que ve cada persona. */
export default {
  build(root, scene, { brand, color, faces, takes }) {
    const title = createTitle(root, scene.title, { ink: color(scene.ink) });
    const sides = scene.clips.map(({ flow, person, label, says, theme }) => {
      const device = createPhone(root, takes[flow]);
      const tag = element(
        root,
        "at pill tag",
        `<img src="${faces[person]}">${label}`,
      );
      const note = element(root, "at pill note", says);
      note.style.background = brand.themes[theme].paper;
      return { device, tag, note, end: takes[flow].duration };
    });

    return async (t) => {
      title.draw(t);
      for (const [i, { device, tag, note, end }] of sides.entries()) {
        const side = i ? 1 : -1;
        const enter = span(t, i * 0.12 - 0.05, 0.7);
        place(device.root, {
          x: mix(side * 1000, side * 262, enter),
          y: 660,
          scale: 0.8,
          extra: `perspective(2200px) rotateY(${side * mix(-50, -7, enter)}deg)`,
        });
        place(tag, {
          x: 540 + side * 262,
          y: 648,
          scale: span(t, 0.45 + i * 0.1, 0.6, ease.spring),
        });
        place(note, {
          x: 540 + side * 236,
          y: i ? 1500 : 1330,
          scale: span(t, saysAt(i), 0.6, ease.spring),
          turn: side * 4,
        });
        await device.show(end);
      }
    };
  },

  sounds(fx, { clips }) {
    for (const i of clips.keys()) fx.pop(saysAt(i), 0.4, 520 + i * 140);
  },
};
