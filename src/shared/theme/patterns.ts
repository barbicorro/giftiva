/** Los patrones que cada persona puede elegir. Los `id` se guardan en la base. */
export const PATTERNS = [
  { id: "formas", name: "Formas" },
  { id: "lunares", name: "Lunares" },
  { id: "rayas", name: "Rayas" },
  { id: "estrellas", name: "Estrellas" },
  { id: "ondas", name: "Ondas" },
  { id: "cuadros", name: "Cuadros" },
  { id: "navidad", name: "Navidad" },
  { id: "flores", name: "Flores" },
] as const;

export type PatternId = (typeof PATTERNS)[number]["id"];

export const isPattern = (value: unknown): value is PatternId =>
  PATTERNS.some(({ id }) => id === value);
