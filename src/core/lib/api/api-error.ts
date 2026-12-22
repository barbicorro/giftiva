const UNAUTHORIZED = 401;
const SERVER_ERROR = 500;

export class ApiError extends Error {
  constructor(
    url: string,
    readonly status: number,
  ) {
    super(`${url} respondió ${status}.`);
  }

  get isExpiredSession(): boolean {
    return this.status === UNAUTHORIZED;
  }

  /** Repetir un pedido mal hecho o sin sesión da siempre lo mismo. */
  get isRetryable(): boolean {
    return this.status >= SERVER_ERROR;
  }
}
