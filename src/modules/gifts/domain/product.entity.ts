/** Lo que una tienda cuenta de un producto. Null es lo que no se encontró. */
export type Product = {
  name: string | null;
  /** En pesos. */
  price: number | null;
  /** Un `data:` con la foto en JPG, lista para mostrar y guardar. */
  photo: string | null;
};
