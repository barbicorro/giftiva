import { imageUrl } from "@/core/images/image";
import { cx } from "@/shared/styles/cx";

type PhotoProps = {
  path: string;
  alt: string;
  className?: string;
};

/** Apenas más oscura, para que una foto de fondo blanco no se funda con la página. */
export function Photo({ path, alt, className }: PhotoProps) {
  return (
    // oxlint-disable-next-line nextjs/no-img-element -- el optimizador de next/image no manda la sesión
    <img
      src={imageUrl(path)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cx("object-cover brightness-96", className)}
    />
  );
}
