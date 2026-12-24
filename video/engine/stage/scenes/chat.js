import { ease, element, place, shake, span } from "../motion.js";
import { createFace } from "../parts/face.js";
import { createTitle } from "../parts/title.js";

const FIRST_ROW = 1130;
const ROW = 160;

/** Un chat sobre una persona. El último mensaje hace temblar todo. */
export default {
  build(root, scene, kit) {
    const title = createTitle(root, scene.title, { ink: kit.color(scene.ink) });
    const ring = element(root, "at ring");
    const star = createFace(root, kit, scene.person, 360);
    const badge = element(root, "at pill badge", scene.badge);
    const bubbles = scene.messages.map(({ from, text, at }, i) => {
      const isRight = i % 2 === 1;
      const node = element(
        root,
        `at bubble${isRight ? " right" : ""}`,
        `<div class="face"><img src="${kit.faces[from]}"></div><p>${text}</p>`,
      );
      return { node, at, side: isRight ? -1 : 1, y: FIRST_ROW + i * ROW };
    });
    const last = scene.messages.at(-1).at;

    return (t) => {
      title.draw(t);
      const [sx, sy] = shake(t, last, 16, 0.6);
      const beat = (1 - ((t * 2) % 1)) ** 3;
      const [x, y] = [540 + sx, 860 + sy];
      place(ring, {
        x,
        y,
        scale: span(t, 0.2, 0.7, ease.spring) * (1 + beat * 0.07),
      });
      place(star, { x, y, scale: span(t, 0.15, 0.7, ease.spring) });
      place(badge, { x, y: y + 185, scale: span(t, 0.5, 0.6, ease.spring) });
      for (const { node, at, side, y: row } of bubbles)
        place(node, {
          x: side * 70 + sx,
          y: row + sy,
          scale: span(t, at, 0.6, ease.spring),
          turn: (span(t, at, 0.5) - 1) * side * 8,
        });
    };
  },

  sounds(fx, { messages }) {
    for (const [i, { at }] of messages.entries())
      fx.pop(at, 0.36, 480 + i * 60);
  },
};
