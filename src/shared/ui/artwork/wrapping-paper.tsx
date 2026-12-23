import type { Theme } from "@/shared/theme/theme";

import { TILE_SIZE, TILES } from "./paper-tiles";

/** El papel de regalo de una persona. Llena el elemento que lo contiene. */
export function WrappingPaper({ theme }: { theme: Theme }) {
  const id = `papel-${theme.id}-${theme.pattern}`;
  const Tile = TILES[theme.pattern];

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full"
      style={{ background: theme.paper }}
    >
      <defs>
        <pattern
          id={id}
          width={TILE_SIZE}
          height={TILE_SIZE}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-12)"
        >
          <Tile theme={theme} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
