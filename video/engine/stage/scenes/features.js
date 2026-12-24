import { element, mix, place, span } from "../motion.js";
import { createPhone, PHONE_GAP } from "../parts/phone.js";
import { createTitle, createVeil } from "../parts/title.js";

/** Varias pantallas seguidas, una por golpe, que se reparten la escena. */
export default {
  build(root, { clips, length }, { color, takes }) {
    const each = length / clips.length;
    const shots = clips.map((clip) => {
      const panel = element(root, "fill");
      panel.style.background = color(clip.background);
      const title = createTitle(panel, clip.title, {
        ink: color(clip.ink ?? "white"),
      });
      createVeil(panel, color(clip.background), title);
      return {
        ...clip,
        panel,
        title,
        device: createPhone(panel, takes[clip.flow]),
      };
    });

    return async (t) => {
      for (const [i, { panel, title, device, from, y }] of shots.entries()) {
        const own = t - i * each;
        const isVisible = own > -0.2 && own < each + 0.3;
        panel.style.visibility = isVisible ? "inherit" : "hidden";
        if (!isVisible) continue;
        const enter = i === 0 ? 1 : span(own, -0.12, 0.34);
        panel.style.clipPath = `inset(0 0 0 ${(1 - enter) * 100}%)`;
        title.draw(own, -0.05);
        const rise = span(own, -0.12, 0.55);
        place(device.root, {
          x: mix(420, 0, rise),
          y: title.bottom + PHONE_GAP - y - Math.max(0, own) * 34,
          scale: 1.2,
          extra: `perspective(2200px) rotateY(${mix(-34, -5, rise)}deg)`,
        });
        await device.show(from + Math.max(0, own) * 1.1);
      }
    };
  },

  sounds(fx, { clips, length }) {
    for (let i = 1; i < clips.length; i++)
      fx.whoosh((i * length) / clips.length, 0.34, 0.4, i % 2 ? 1 : -1);
  },
};
