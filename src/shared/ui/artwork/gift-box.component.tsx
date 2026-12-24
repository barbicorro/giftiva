import { cx } from "@/shared/styles/cx";
import { wrapOf } from "@/shared/theme/wraps";

import { Bow } from "./bow.component";

type GiftBoxProps = {
  /** El papel sale de acá, así cada regalo tiene siempre el mismo. */
  seed: string;
  className?: string;
};

/** El paquete de un regalo sin foto, envuelto en el papel que le toca. */
export function GiftBox({ seed, className }: GiftBoxProps) {
  const { theme, style } = wrapOf(seed);
  const ribbon = { background: theme.ribbon };

  return (
    <div
      aria-hidden="true"
      className={cx("relative w-full overflow-hidden", className)}
      style={style}
    >
      <div
        className="absolute inset-y-0 left-1/2 w-[11%] -translate-x-1/2"
        style={ribbon}
      />
      <div
        className="absolute inset-x-0 top-1/2 h-[14%] -translate-y-1/2"
        style={ribbon}
      />
      <Bow
        color={theme.ribbon}
        outline={theme.dark}
        className="absolute top-1/2 left-1/2 aspect-square h-3/5 -translate-1/2"
      />
    </div>
  );
}
