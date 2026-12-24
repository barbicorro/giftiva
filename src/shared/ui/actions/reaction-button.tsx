import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cx } from "@/shared/styles/cx";

type ReactionButtonProps = ComponentProps<"button"> & { icon: LucideIcon };

/** Responder a una publicación. Con `aria-pressed` se pinta cuando está puesto. */
export function ReactionButton(props: ReactionButtonProps) {
  const { icon: Icon, type = "button", className, children, ...button } = props;

  return (
    <button
      type={type}
      className={cx(
        "group/reaction inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line/50 px-3.5 text-sm font-semibold transition-colors hover:border-paper hover:text-paper aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-white",
        className,
      )}
      {...button}
    >
      <Icon
        aria-hidden="true"
        className="size-4.5 flex-none transition-transform duration-300 ease-screen group-aria-pressed/reaction:scale-115"
      />
      {children}
    </button>
  );
}
