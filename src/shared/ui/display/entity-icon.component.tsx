import type { Icon } from "@/core/icon";
import { findPresetIcon } from "@/shared/icons/preset-icons";
import { cx } from "@/shared/styles/cx";

import { Photo } from "./photo.component";

type EntityIconProps = {
  icon: Icon | null;
  className?: string;
};

export function EntityIcon({ icon, className = "size-5" }: EntityIconProps) {
  if (!icon) return null;
  if (icon.kind === "image") {
    return (
      <Photo
        path={icon.path}
        alt=""
        className={cx("flex-none rounded-md", className)}
      />
    );
  }

  const preset = findPresetIcon(icon.name);
  if (!preset) return null;
  return (
    <preset.Icon aria-hidden="true" className={cx("flex-none", className)} />
  );
}
