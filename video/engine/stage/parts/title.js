import { ease, element, mix, span } from "../motion.js";

/** Un título que entra palabra por palabra. */
export function createTitle(parent, text, { ink, isBig = false, top } = {}) {
  const words = text
    .split(" ")
    .map((word) => `<span class="word"><span>${word}</span></span>`);
  const root = element(parent, `title${isBig ? " big" : ""}`, words.join(" "));
  root.style.color = ink;
  if (top !== undefined) root.style.top = `${top}px`;
  const inner = [...root.querySelectorAll(".word > span")];
  return {
    root,
    draw(t, start = 0.05, end = Number.POSITIVE_INFINITY) {
      for (const [index, word] of inner.entries()) {
        const enter = span(t, start + index * 0.045, 0.5);
        const leave = span(t, end - 0.22 + index * 0.012, 0.2, ease.in);
        word.style.transform = `translateY(${mix(125, 0, enter) - leave * 125}%) rotate(${mix(9, 0, enter)}deg)`;
      }
    },
  };
}

/** Tapa lo que pasa por detrás de un título. */
export function createVeil(parent, color) {
  const root = element(parent, "at veil");
  root.style.background = `linear-gradient(${color} 84%, transparent)`;
}
