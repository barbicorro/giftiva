export type Area = { x: number; y: number; width: number; height: number };

type Pixels = Pick<ImageData, "data" | "width" | "height">;

/** Desde acá, un color cuenta como blanco. JPEG nunca lo guarda exacto. */
const WHITE_MIN = 240;
/** Menos que esto en una línea es ruido. */
const NOISE = 0.01;
/** El borde de una foto está casi lleno; el de un objeto recortado, no. */
const EDGE_FILLED = 0.6;
/** Dónde se mira el borde, por si está un poco inclinado. */
const EDGE_DEPTH = 0.03;

type Range = { start: number; end: number };

/**
 * La parte de una foto sin los márgenes blancos que agregan las tiendas. Un
 * objeto suelto sobre blanco queda como está: sin aire, el recorte lo cortaría.
 */
export function trimMargins({ data, width, height }: Pixels): Area {
  const isInk = (x: number, y: number): boolean => {
    const at = (y * width + x) * 4;
    return Math.min(data[at], data[at + 1], data[at + 2]) < WHITE_MIN;
  };
  const columnInk = (x: number, { start, end }: Range) =>
    share(start, end, (y) => isInk(x, y));
  const rowInk = (y: number, { start, end }: Range) =>
    share(start, end, (x) => isInk(x, y));

  const all = { x: whole(width), y: whole(height) };
  const box = {
    x: inkRange(width, (x) => columnInk(x, all.y)),
    y: inkRange(height, (y) => rowInk(y, all.x)),
  };
  const x = hasEdges(box.x, (at) => columnInk(at, box.y))
    ? insideOf(box.x, width)
    : all.x;
  const y = hasEdges(box.y, (at) => rowInk(at, box.x))
    ? insideOf(box.y, height)
    : all.y;

  return {
    x: x.start,
    y: y.start,
    width: x.end - x.start,
    height: y.end - y.start,
  };
}

const whole = (length: number): Range => ({ start: 0, end: length });

/** Donde hubo margen, la primera línea mezcla los dos colores: también se va. */
const insideOf = ({ start, end }: Range, length: number): Range => ({
  start: start > 0 ? start + 1 : start,
  end: end < length ? end - 1 : end,
});

/** Qué parte de los puntos entre `start` y `end` cumple la condición. */
function share(
  start: number,
  end: number,
  matches: (at: number) => boolean,
): number {
  let count = 0;
  for (let at = start; at < end; at++) if (matches(at)) count++;
  return count / (end - start);
}

/** Desde la primera hasta la última línea con dibujo. Sin ninguna, todo. */
function inkRange(length: number, inkAt: (at: number) => number): Range {
  let start = 0;
  let end = length;
  while (start < end && inkAt(start) <= NOISE) start++;
  while (end > start && inkAt(end - 1) <= NOISE) end--;
  return start === end ? whole(length) : { start, end };
}

function hasEdges(
  { start, end }: Range,
  inkAt: (at: number) => number,
): boolean {
  const depth = Math.floor((end - start) * EDGE_DEPTH);
  return (
    inkAt(start + depth) >= EDGE_FILLED && inkAt(end - 1 - depth) >= EDGE_FILLED
  );
}
