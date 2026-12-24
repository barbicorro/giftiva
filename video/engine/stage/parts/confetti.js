import { element, place, random } from "../motion.js";

/** Papelitos que salen de un punto y caen. */
export function createConfetti(parent, { brand }, { x, y, count = 90 }) {
  const colors = Object.values(brand.themes).flatMap(({ ribbon, light }) => [
    ribbon,
    light,
    "#ffffff",
  ]);
  const pieces = Array.from({ length: count }, (_, i) => {
    const node = element(parent, "at");
    const size = 14 + random(i) * 22;
    node.style.cssText += `;width:${size}px;height:${size * (random(i + 50) > 0.5 ? 0.5 : 1)}px;background:${colors[i % colors.length]};border-radius:${random(i + 90) > 0.6 ? "50%" : "4px"}`;
    return node;
  });
  return (t) => {
    for (const [i, node] of pieces.entries()) {
      if (t < 0) {
        node.style.opacity = 0;
        continue;
      }
      const angle = -Math.PI / 2 + (random(i + 1) - 0.5) * 2.3;
      const speed = 900 + random(i + 2) * 1700;
      const drag = (1 - Math.exp(-2.6 * t)) / 2.6;
      place(node, {
        x: x + Math.cos(angle) * speed * drag + Math.sin(t * 4 + i) * 24,
        y: y + Math.sin(angle) * speed * drag + 420 * t ** 2,
        turn: t * (random(i + 3) - 0.5) * 900,
        extra: `rotateX(${t * 500 * random(i + 4)}deg)`,
        opacity: 1,
      });
    }
  };
}
