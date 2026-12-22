import type { Theme } from "@/shared/theme/theme";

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

/** El papel de regalo de una persona. Llena el elemento que lo contiene. */
export function WrappingPaper({ theme }: { theme: Theme }) {
  const { paper, dark, light, dot, ribbon } = theme;
  const id = `papel-${theme.id}`;

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full"
      style={{ background: paper }}
    >
      <defs>
        <pattern
          id={id}
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-12)"
        >
          {theme.pattern === "flowers" ? (
            <>
              <Flower
                petals={light}
                center={dot}
                transform="translate(26 28)"
              />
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
          ) : (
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
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
