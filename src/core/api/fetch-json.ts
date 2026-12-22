import { ApiError } from "./api-error";

export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new ApiError(url, response.status);
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- la respuesta es de nuestra propia API
  return (await response.json()) as T;
}
