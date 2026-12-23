export type Area = { x: number; y: number; width: number; height: number };

/** Cuatro valores por punto: rojo, verde, azul y transparencia. */
type Pixels = { data: ArrayLike<number>; width: number; height: number };

/** Desde acá, un color cuenta como blanco. JPEG nunca lo guarda exacto. */
const WHITE_MIN = 240;
/** Menos que esto en una línea es ruido. */
const NOISE = 0.01;
/** El borde de una foto está casi lleno; el de un objeto recortado, no. */
const EDGE_FILLED = 0.6;
/** Hasta dónde se busca el borde, por si está un poco inclinado. */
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
  const x = filledRange(box.x, width, (at) => columnInk(at, box.y)) ?? all.x;
  const y = filledRange(box.y, height, (at) => rowInk(at, box.x)) ?? all.y;

  return {
    x: x.start,
    y: y.start,
    width: x.end - x.start,
    height: y.end - y.start,
  };
}

const whole = (length: number): Range => ({ start: 0, end: length });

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

/**
 * Desde donde los dos bordes ya están llenos, sin el filo blanco que deja uno
 * inclinado. Null si alguno no se llena: no es el borde de una foto.
 */
function filledRange(
  { start, end }: Range,
  length: number,
  inkAt: (at: number) => number,
): Range | null {
  const depth = Math.floor((end - start) * EDGE_DEPTH);
  const first = firstFilled(depth, (step) => inkAt(start + step));
  const last = firstFilled(depth, (step) => inkAt(end - 1 - step));
  if (first === null || last === null) return null;
  // Donde hubo margen, la primera línea mezcla los dos colores: también se va.
  return {
    start: start > 0 ? start + first + 1 : 0,
    end: end < length ? end - last - 1 : length,
  };
}

function firstFilled(
  depth: number,
  inkAt: (step: number) => number,
): number | null {
  for (let step = 0; step <= depth; step++) {
    if (inkAt(step) >= EDGE_FILLED) return step;
  }
  return null;
}
