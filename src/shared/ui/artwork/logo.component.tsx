import { APP_NAME, BRAND_COLOR } from "@/shared/brand";

type GiftColors = { paper: string; ribbon: string };

type BowOptions = {
  color: string;
  /** El color de atrás, que separa el moño de la cinta. */
  outline: string;
  transform: string;
};

/**
 * El moño de la marca, con el nudo en el origen de `transform`. Es una función
 * y no un componente porque `ImageResponse` no acepta componentes dentro de un
 * `<svg>`.
 */
export const drawBow = ({ color, outline, transform }: BowOptions) => (
  <g
    transform={transform}
    fill={color}
    stroke={outline}
    strokeWidth="5"
    strokeLinejoin="round"
  >
    <path
      paintOrder="stroke"
      d="M0 0C-7-15-23-23-31-16-38-8-31 12-23 12-15 12-6 6 0 0ZM0 0C7-15 23-23 31-16 38-8 31 12 23 12 15 12 6 6 0 0Z"
    />
    <path
      fill="none"
      strokeWidth="3.6"
      strokeLinecap="round"
      d="M-9-2C-16-8-22-10-25-8M9-2C16-8 22-10 25-8"
    />
    <rect paintOrder="stroke" x="-7.5" y="-8" width="15" height="15" rx="5" />
  </g>
);

const drawTails = ({ color, outline, transform }: BowOptions) => (
  <path
    transform={transform}
    fill={color}
    stroke={outline}
    strokeWidth="5"
    strokeLinejoin="round"
    paintOrder="stroke"
    d="M-3 4-16 27-8 25-3 31-1 6ZM3 4 16 27 8 25 3 31 1 6Z"
  />
);

/** El símbolo de la marca: un regalo visto de arriba, en un cuadrado de 100. */
const drawGift = ({ paper, ribbon }: GiftColors, radius = 0) => {
  const bow = {
    color: ribbon,
    outline: paper,
    transform: "translate(50 46) scale(1.08)",
  };

  return (
    <g>
      <rect width="100" height="100" rx={radius} fill={paper} />
      <path
        fill="none"
        stroke={ribbon}
        strokeWidth="10"
        d="M50 0V100M0 46H100"
      />
      {drawTails(bow)}
      {drawBow(bow)}
    </g>
  );
};

/** Los colores según el fondo. La cinta es un corte, así que lleva el suyo. */
const TONES = {
  onPaper: { paper: "#ffffff", ribbon: "var(--paper)", name: "text-white" },
  onWhite: { paper: "var(--paper)", ribbon: "#ffffff", name: "text-ink" },
};

/** El símbolo y el nombre de la app. */
export function Logo({ tone }: { tone: keyof typeof TONES }) {
  const { name, ...colors } = TONES[tone];

  return (
    <span className="inline-flex items-center gap-[0.3em] align-top font-logo tracking-tight">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="size-[1.2em]">
        {drawGift(colors, 24)}
      </svg>
      <span className={name}>{APP_NAME}</span>
    </span>
  );
}

/** El ícono de la app, dibujado para `ImageResponse`. */
export function AppIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {drawGift({ paper: BRAND_COLOR, ribbon: "#ffffff" })}
    </svg>
  );
}
