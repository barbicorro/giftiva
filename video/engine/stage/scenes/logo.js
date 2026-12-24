import { ease, element, mix, place, span } from "../motion.js";
import { createConfetti } from "../parts/confetti.js";
import { coverSounds, createCover } from "../parts/cover.js";
import { createTitle } from "../parts/title.js";

/**
 * El logo sobre el papel. Con `tagline` presenta la app y con `title`, que
 * puede llevar `address` abajo, cierra el video entre papelitos.
 */
export default {
  isCut: true,

  build(root, scene, kit) {
    const { theme = "frambuesa", tagline, title, address } = scene;
    const drawCover = createCover(root, kit, { theme, size: 130 });
    const line = tagline && element(root, "at tagline", tagline);
    const confetti = title && createConfetti(root, kit, { x: 540, y: 900 });
    const call =
      title &&
      createTitle(root, title, {
        ink: kit.color(`${theme}.ribbon`),
        top: 1040,
      });
    const link = address && element(root, "at pill link", address);

    return (t) => {
      drawCover(t, title ? 840 : 880);
      if (line)
        place(line, {
          y: mix(1070, 1030, span(t, 0.8, 0.5)),
          opacity: span(t, 0.8, 0.4),
        });
      confetti?.(t);
      call?.draw(t, 0.75);
      if (link)
        place(link, {
          x: 540,
          y: 1400,
          scale: span(t, 1.25, 0.6, ease.spring),
        });
    };
  },

  sounds: coverSounds,
};
