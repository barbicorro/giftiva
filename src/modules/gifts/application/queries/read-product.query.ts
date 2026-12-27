import { GIFT_NAME_MAX_LENGTH } from "../../domain/gift.entity";
import type { ProductReader } from "../../domain/product-reader.interface";
import type { Product } from "../../domain/product.entity";
import { nameFromLink } from "../name-from-link";

type Deps = { products: ProductReader };

/** Hay tiendas que no dejan leer sus páginas, pero el link suele traer el nombre. */
export async function readProduct(
  { products }: Deps,
  url: string,
): Promise<Product> {
  const product = await products.read(url);
  const name = product?.name ?? nameFromLink(url);

  return {
    name: name?.slice(0, GIFT_NAME_MAX_LENGTH).trimEnd() ?? null,
    price: product?.price ?? null,
    photo: product?.photo ?? null,
  };
}
