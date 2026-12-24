/** El color de la marca. `ImageResponse` no lee las variables de CSS. */
export const BRAND = "#c2134f";

const LETTER =
  "M52 4C74 4 91 17 95 37H70C67 31 62 28 56 28 47 28 43 38 43 50S47 72 57 72C64 72 69 69 70 63H57V48H96V52C96 78 78 96 52 96 24 96 4 77 4 50S24 4 52 4Z";

/** El moño, con el nudo en el origen de `transform`. */
export const drawBow = (color: string, transform: string) => (
  <g
    transform={transform}
    fill="none"
    stroke={color}
    strokeWidth="5.7"
    strokeLinejoin="round"
  >
    <path d="M0 0C-2-9-7-15-12-14-18-12-16-2 0 0 16-2 18-12 12-14 7-15 2-9 0 0Z" />
    <path d="M-9 13 0 0 9 13" />
  </g>
);

/**
 * Una G envuelta. La cinta sigue por la abertura de la letra y es un corte, así
 * que va del color del fondo. Es una función y no un componente porque
 * `ImageResponse` no acepta componentes dentro de un `<svg>`.
 */
const drawLetter = (letter: string, ribbon: string) => (
  <g>
    <path fill={letter} d={LETTER} />
    <g fill="none" stroke={ribbon} strokeLinejoin="round">
      <path strokeWidth="6" d="M24 0V100M0 42.5H50" />
    </g>
    {drawBow(ribbon, "translate(24 42.5) scale(.88)")}
  </g>
);

type LogoProps = {
  /** El color del fondo, porque la cinta es un corte en la letra. */
  ribbon?: string;
};

/** El nombre de la app, con el logo como primera letra. */
export function Logo({ ribbon = "var(--paper)" }: LogoProps) {
  return (
    <span className="inline-flex items-baseline gap-[0.08em] font-display">
      <span className="sr-only">Giftiva</span>
      <svg
        aria-hidden="true"
        viewBox="2 2 96 96"
        className="size-[1.2em] translate-y-[0.18em]"
      >
        {drawLetter("currentColor", ribbon)}
      </svg>
      <span aria-hidden="true">iftiva</span>
    </span>
  );
}

/** El ícono de la app, dibujado para `ImageResponse`. */
export function AppIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="-18 -18 136 136">
      <rect x="-18" y="-18" width="136" height="136" fill={BRAND} />
      {drawLetter("#ffffff", BRAND)}
    </svg>
  );
}
