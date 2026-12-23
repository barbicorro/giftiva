import type { ReactNode } from "react";

import type { PatternId } from "@/shared/theme/patterns";
import type { Theme } from "@/shared/theme/theme";

/** El lado del cuadrado que se repite. Cada dibujo tiene que encajar en él. */
export const TILE_SIZE = 96;

type TileProps = { theme: Theme };

const PETALS = [
  [0, -12],
  [11.4, -3.7],
  [7, 9.7],
  [-7, 9.7],
  [-11.4, -3.7],
];

type FlowerProps = {
  petals: string;
  center: string;
  transform: string;
};

function Flower({ petals, center, transform }: FlowerProps) {
  return (
    <g transform={transform}>
      {PETALS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8.5" fill={petals} />
      ))}
      <circle r="6.5" fill={center} />
    </g>
  );
}

function Flowers({ theme }: TileProps) {
  const { paper, dark, light, dot } = theme;

  return (
    <>
      <Flower petals={light} center={dot} transform="translate(26 28)" />
      <Flower
        petals="#ffffff"
        center={paper}
        transform="translate(74 76) scale(.72) rotate(30)"
      />
      <path fill={dark} d="M66 18c8-10 20-8 22-6-2 8-12 14-22 6z" />
      <path fill={dark} d="M14 72c4-12 16-14 19-13 1 9-7 18-19 13z" />
      <circle cx="50" cy="50" r="3.5" fill={dot} />
      <circle cx="3.5" cy="50" r="3.5" fill={dot} />
    </>
  );
}

function Shapes({ theme }: TileProps) {
  const { light, dot, ribbon } = theme;

  return (
    <>
      <path fill={light} d="M8 40a20 20 0 0 1 40 0z" />
      <path fill={dot} d="M58 88a18 18 0 0 1 36 0z" />
      <path fill={ribbon} d="M60 12l28 14-24 18z" />
      <path
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        d="M8 66q7-9 14 0t14 0 10 0"
      />
      <circle cx="70" cy="58" r="4.5" fill="#ffffff" />
      <circle cx="30" cy="86" r="4.5" fill={light} />
    </>
  );
}

function Dots({ theme }: TileProps) {
  return (
    <>
      <circle cx="24" cy="24" r="10" fill={theme.light} />
      <circle cx="72" cy="72" r="10" fill={theme.light} />
      <circle cx="72" cy="24" r="5" fill={theme.dot} />
      <circle cx="24" cy="72" r="5" fill="#ffffff" />
    </>
  );
}

function Stripes({ theme }: TileProps) {
  return (
    <>
      <path fill={theme.light} d="M0 0h20v96H0z" />
      <path fill={theme.dark} d="M48 0h20v96H48z" />
      <path fill={theme.dot} d="M32 0h4v96h-4zM80 0h4v96h-4z" />
    </>
  );
}

const STAR = "M0-13 3.8-4.6 13-4 6 2.2 8.2 11 0 6.2-8.2 11-6 2.2-13-4-3.8-4.6z";

function Stars({ theme }: TileProps) {
  return (
    <>
      <path fill={theme.dot} d={STAR} transform="translate(26 28)" />
      <path fill="#ffffff" d={STAR} transform="translate(74 74) scale(.75)" />
      <path
        fill={theme.light}
        d={STAR}
        transform="translate(76 22) scale(.5)"
      />
      <path
        fill={theme.light}
        d={STAR}
        transform="translate(24 76) scale(.5)"
      />
      <circle cx="50" cy="50" r="3" fill="#ffffff" />
    </>
  );
}

const wave = (y: number) => `M0 ${y}q12-14 24 0t24 0 24 0 24 0`;

function Waves({ theme }: TileProps) {
  return (
    <g fill="none" strokeWidth="6">
      <path stroke={theme.light} d={wave(16)} />
      <path stroke={theme.dark} d={wave(40)} />
      <path stroke={theme.light} d={wave(64)} />
      <path stroke={theme.dot} d={wave(88)} />
    </g>
  );
}

function Checks({ theme }: TileProps) {
  return (
    <>
      <path fill={theme.light} fillOpacity="0.45" d="M0 0h48v96H0z" />
      <path fill={theme.light} fillOpacity="0.45" d="M0 0h96v48H0z" />
      <path fill={theme.dot} d="M70 0h4v96h-4zM0 70h96v4H0z" />
    </>
  );
}

function Christmas({ theme }: TileProps) {
  return (
    <>
      <path fill={theme.light} d="M26 6l12 16h-7l11 14H10l11-14h-7z" />
      <path fill={theme.dark} d="M23 36h6v7h-6z" />
      <circle cx="26" cy="6" r="4" fill={theme.dot} />
      <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
        <path d="M72 56v32M58.1 64l27.8 16M85.9 64 58.1 80" />
      </g>
      <circle cx="72" cy="26" r="8" fill={theme.ribbon} />
      <path fill="#ffffff" d="M69 14h6v5h-6z" />
      <circle cx="26" cy="72" r="3.5" fill={theme.dot} />
      <circle cx="46" cy="54" r="2.5" fill="#ffffff" />
    </>
  );
}

export const TILES: Record<PatternId, (props: TileProps) => ReactNode> = {
  formas: Shapes,
  lunares: Dots,
  rayas: Stripes,
  estrellas: Stars,
  ondas: Waves,
  cuadros: Checks,
  navidad: Christmas,
  flores: Flowers,
};
