import type { Product } from "./product.entity";

export interface ProductReader {
  /** Null si la página no se puede leer o no es la de un producto. */
  read(url: string): Promise<Product | null>;
}
