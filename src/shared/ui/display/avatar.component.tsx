import { cx } from "@/shared/styles/cx";

import { Photo } from "./photo.component";

const SIZES = {
  /** Como el ícono de un `Tag`, para que los textos queden en columna. */
  icon: "size-3.5 text-[0.5rem]",
  sm: "size-7 text-xs",
  base: "size-9 text-base",
  md: "size-11 text-lg",
  tile: "size-16 text-2xl",
  lg: "size-20 text-3xl sm:size-24",
};

type AvatarProps = {
  name: string;
  imagePath: string | null;
  color: string;
  size?: keyof typeof SIZES;
};

export function Avatar({ name, imagePath, color, size = "sm" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "grid flex-none place-items-center overflow-hidden rounded-full font-bold text-white uppercase",
        SIZES[size],
      )}
      style={{ background: color }}
    >
      {imagePath ? (
        <Photo path={imagePath} alt="" className="size-full" />
      ) : (
        name.trim().charAt(0)
      )}
    </span>
  );
}
