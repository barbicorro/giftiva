import { wrapOf } from "@/lib/theme";

import { Bow } from "./bow";

/** El paquete de un regalo, envuelto en el papel que le toca. */
export function GiftBox({ giftId }: { giftId: string }) {
  const { theme, style } = wrapOf(giftId);
  const ribbon = { background: theme.ribbon };

  return (
    <div
      aria-hidden="true"
      className="relative size-23 flex-none overflow-hidden rounded-[0.875rem]"
      style={style}
    >
      <div className="absolute inset-y-0 left-6.5 w-3.5" style={ribbon} />
      <div className="absolute inset-x-0 top-6.5 h-3.5" style={ribbon} />
      <Bow
        color={theme.ribbon}
        outline={theme.dark}
        className="absolute top-2 left-2.25 size-12"
      />
    </div>
  );
}
