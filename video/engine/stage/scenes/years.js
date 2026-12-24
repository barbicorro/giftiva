import {
  clamp,
  ease,
  element,
  mix,
  place,
  random,
  shake,
  span,
} from "../motion.js";
import { createBox } from "../parts/box.js";
import { createTitle } from "../parts/title.js";

const PER_ROW = 6;
const RAIN = 46;

/** Un regalo por segundo, siempre el mismo, y la lluvia que lo resume. */
export default {
  build(root, scene, kit) {
    const ink = kit.color(scene.ink);
    const { gift, years } = scene;
    const labels = years.map(({ label }) =>
      createTitle(root, label, { ink, isBig: true, top: 190 }),
    );
    const boxes = years.map(({ theme }) =>
      createBox(root, kit, { theme, gift }),
    );
    const rain = Array.from({ length: RAIN }, (_, i) => {
      const node = element(root, "at", kit.drawings[gift]);
      node.style.width = node.style.height = `${190 + random(i) * 170}px`;
      return node;
    });
    const title = createTitle(root, scene.title, {
      ink,
      isBig: true,
      top: 420,
    });
    const end = years.length;

    return (t) => {
      for (const [i, draw] of boxes.entries()) {
        const own = t - i;
        const enter = i === 0 ? 1 : span(own, -0.12, 0.3);
        const land = Math.max(0, own - 0.18);
        const isShaking = own > 0 && own < 0.5;
        draw({
          x: mix(1700, 540, enter) - span(own, 0.86, 0.22, ease.in) * 1200,
          y: 1560,
          scale: 1.18,
          squash: isShaking
            ? Math.sin(clamp((own - 0.28) / 0.22) * Math.PI) * 0.14
            : Math.exp(-land * 9) * Math.sin(land * 26) * 0.05,
          turn: isShaking ? Math.sin(own * 44) * 1.6 * clamp(own * 4) : 0,
          open: own - 0.5,
          rise: 215,
          grow: 1.15,
          opacity: own > -0.15 && own < 1.1 ? 1 : 0,
        });
        labels[i].draw(t, i === 0 ? -1 : i - 0.05, i + 0.98);
      }
      const [sx, sy] = shake(t, end, 26);
      for (const [i, node] of rain.entries()) {
        // Caen y se apilan: primero las de abajo.
        const row = Math.floor(i / PER_ROW);
        const fall = t - end + 0.28 - row * 0.085 - random(i + 9) * 0.12;
        const floor = 1660 - row * 118 + random(i + 60) * 60;
        place(node, {
          x: (i % PER_ROW) * 190 - 130 + random(i + 20) * 90 + sx,
          y: Math.min(floor, -420 + Math.max(0, fall) ** 1.5 * 6400) + sy,
          turn: (random(i + 30) - 0.5) * 100 + clamp(0.5 - fall) * 160,
          opacity: fall > 0 ? 1 : 0,
        });
      }
      title.draw(t, end - 0.04);
      title.root.style.scale = 1 + clamp(t - end) * 0.05;
    };
  },

  sounds(fx, { years }) {
    for (const i of years.keys()) {
      if (i > 0) fx.whoosh(i, 0.22, 0.35);
      fx.boom(i + 0.5, 0.4, { length: 0.7 });
      fx.pop(i + 0.55, 0.3, 380 + i * 70);
    }
  },
};
