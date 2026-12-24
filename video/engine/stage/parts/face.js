import { element } from "../motion.js";

/** La cara de una persona, con el centro en el origen. */
export function createFace(parent, { faces }, person, size) {
  const root = element(parent, "at face", `<img src="${faces[person]}">`);
  root.style.width = root.style.height = `${size}px`;
  root.style.margin = `${-size / 2}px`;
  return root;
}
