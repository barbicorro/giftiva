/** Todas las direcciones de la app. Ninguna se escribe a mano en otro lado. */
export const ROUTES = {
  home: "/",
  login: "/login",
  people: "/personas",
  settings: "/configuracion",
  invitation: "/invitacion",
} as const;

export const NEW_GIFT_PARAM = "nuevo";

export const SIZES_ANCHOR = "talles";

export const giftAnchor = (id: string) => `regalo-${id}`;

export const personPath = (id: string) => `${ROUTES.people}/${id}`;

export const newGiftPath = (ownerId: string) =>
  `${personPath(ownerId)}?${NEW_GIFT_PARAM}`;

export const giftPath = (ownerId: string, id: string) =>
  `${personPath(ownerId)}#${giftAnchor(id)}`;

export const sizesPath = `${ROUTES.settings}#${SIZES_ANCHOR}`;

export const invitationPath = (code: string) => `${ROUTES.invitation}/${code}`;
