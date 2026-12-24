import { clamp, ease, mix, place, span } from "../motion.js";
import { createBox } from "../parts/box.js";
import { createConfetti } from "../parts/confetti.js";
import { createFace } from "../parts/face.js";
import { createTitle } from "../parts/title.js";

const OPEN_AT = 1;

/** El regalo que se abre, con las caras de todos festejando. */
export default {
  build(root, scene, kit) {
    const title = createTitle(root, scene.title, { ink: kit.color(scene.ink) });
    const box = createBox(root, kit, scene);
    const confetti = createConfetti(root, kit, { x: 540, y: 1150 });
    const people = scene.people.map((person) =>
      createFace(root, kit, person, 200),
    );
    const gap = 1000 / people.length;

    return (t) => {
      const open = t - OPEN_AT;
      const isClosed = open < 0;
      title.draw(t, OPEN_AT + 0.05);
      box({
        y: 1440,
        scale: mix(0.7, 1.12, span(t, -0.1, 0.8)),
        turn: isClosed ? Math.sin(t * 40) * 2.2 * clamp(t) ** 2 : 0,
        squash: isClosed
          ? Math.sin(clamp((open + 0.25) / 0.25) * Math.PI) * 0.12
          : 0,
        open,
        rise: 300,
        grow: 1.35,
        glow: span(open, 0, 0.3) * (0.85 + Math.sin(t * 5) * 0.1),
      });
      confetti(open);
      for (const [i, node] of people.entries())
        place(node, {
          x: 40 + gap * (i + 0.5),
          y: 1590 - Math.abs(Math.sin((t + i * 0.12) * Math.PI * 2)) * 26,
          scale: span(open, 0.3 + i * 0.1, 0.6, ease.spring),
        });
    };
  },

  sounds(fx) {
    fx.boom(OPEN_AT, 0.6);
    fx.crash(OPEN_AT, 0.4);
    fx.chime(OPEN_AT + 0.05, [86, 90, 93, 98], 0.16);
  },
};
