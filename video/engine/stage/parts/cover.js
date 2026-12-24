import { element, mix, place, shake, span } from "../motion.js";
import { wrap } from "./paper.js";

/** El fondo de papel con el logo, que cae con un golpe y un destello. */
export function createCover(parent, { brand }, { theme, size }) {
  const { paper } = brand.themes[theme];
  const ground = element(parent, "fill", wrap(brand, theme));
  const plate = element(parent, "fill");
  plate.style.background = `radial-gradient(circle at 50% 46%, ${paper} 34%, transparent 74%)`;
  const root = element(
    parent,
    "at logo",
    `<div class="mark">${brand.logo}</div><div class="name">${[...brand.name].map((letter) => `<b>${letter}</b>`).join("")}</div>`,
  );
  root.style.setProperty("--paper", paper);
  root.style.fontSize = `${size}px`;
  const [mark, name] = root.children;
  mark.replaceChildren(mark.querySelector("svg"));
  const letters = [...name.children];
  const room = name.getBoundingClientRect().width + size * 0.26;
  const flash = element(parent, "fill flash");

  return (t, y) => {
    const [sx, sy] = shake(t, 0.02, 32, 0.55);
    place(ground, { x: sx, y: sy, scale: 1.35 - t * 0.05, turn: t * 2 });
    flash.style.opacity = 1 - span(t, 0, 0.35);
    // El símbolo cae solo en el medio y después le hace lugar al nombre.
    const slam = span(t, 0, 0.28);
    const open = span(t, 0.38, 0.5);
    mark.style.transform = `translateX(${((1 - open) * room) / 2}px) scale(${mix(4.2, 1, slam) * mix(1.75, 1, open)}) rotate(${mix(-28, 0, slam)}deg)`;
    for (const [i, letter] of letters.entries())
      letter.style.transform = `translateY(${mix(130, 0, span(t, 0.56 + i * 0.026, 0.4))}%)`;
    place(root, { x: 540 + sx, y: y + sy, scale: 1 + t * 0.014 });
  };
}

export function coverSounds(fx) {
  fx.boom(0, 0.7);
  fx.crash(0, 0.5, 3);
}
