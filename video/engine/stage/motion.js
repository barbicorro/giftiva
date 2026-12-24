export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const mix = (a, b, x) => a + (b - a) * x;

export const ease = {
  out: (x) => 1 - (1 - x) ** 4,
  in: (x) => x ** 3,
  inOut: (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
  /** Se pasa un poco y vuelve, como un resorte. */
  spring: (x) => 1 - Math.exp(-6.5 * x) * Math.cos(10.5 * x) * (1 - x),
};

/** De 0 a 1 entre dos momentos. */
export const span = (t, start, length, curve = ease.out) =>
  curve(clamp((t - start) / length));

/** Un temblor que se apaga. */
export const shake = (t, start, size, length = 0.45) => {
  const x = t - start;
  if (x < 0 || x > length) return [0, 0];
  const force = size * (1 - x / length) ** 2;
  return [Math.sin(x * 95) * force, Math.cos(x * 71) * force];
};

/** Azar repetible: el cuadro 100 es igual aunque se dibuje solo. */
export function random(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function element(parent, className = "", html = "") {
  const node = document.createElement("div");
  node.className = className;
  node.innerHTML = html;
  parent.append(node);
  return node;
}

export function place(
  node,
  { x = 0, y = 0, scale = 1, turn = 0, opacity = 1, extra = "" },
) {
  node.style.transform = `translate(${x}px, ${y}px) ${extra} rotate(${turn}deg) scale(${scale})`;
  node.style.opacity = opacity;
}

/** Un valor por momentos, con una curva suave entre cada uno. */
export function follow(points, t, key) {
  const next = points.findIndex((point) => point.at > t);
  if (next === 0) return points[0][key];
  if (next < 0) return points.at(-1)[key];
  const [from, to] = [points[next - 1], points[next]];
  return mix(from[key], to[key], ease.inOut((t - from.at) / (to.at - from.at)));
}
