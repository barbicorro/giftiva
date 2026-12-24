export const VIEW_MODES = ["cards", "list"] as const;

export type ViewMode = (typeof VIEW_MODES)[number];

/** En una cookie, para que el servidor ya dibuje la vista elegida. */
export const VIEW_MODE_COOKIE = "regaloteca-view";

export const parseViewMode = (value: string | undefined): ViewMode =>
  VIEW_MODES.find((mode) => mode === value) ?? "cards";
