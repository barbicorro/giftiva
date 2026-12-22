/**
 * A veces Supabase rechaza una sesión recién renovada (PGRST303) porque el
 * reloj de uno de sus servidores está atrasado. Pasa en Clozzy. Se arregla
 * reintentando, porque el pedido suele caer en otro servidor.
 *
 * El encabezado cambia en cada intento: Next guarda los pedidos iguales
 * durante un render, y sin ese cambio devolvería el mismo error.
 */
const RETRIES = 2;

export function withClockSkewRetry(send: typeof fetch): typeof fetch {
  return async (input, init) => {
    let response = await send(input, init);

    for (let retry = 1; retry <= RETRIES; retry++) {
      if (!(await isClockSkew(response))) break;
      const headers = new Headers(init?.headers);
      headers.set("x-giftiva-retry", String(retry));
      response = await send(input, { ...init, headers });
    }

    return response;
  };
}

async function isClockSkew(response: Response): Promise<boolean> {
  if (response.status !== 401) return false;
  const body = await response
    .clone()
    .json()
    .catch(() => null);
  return body?.code === "PGRST303";
}
