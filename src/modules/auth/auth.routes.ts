export const LOGIN_PATH = "/login";
export const SIGN_UP_PATH = "/registro";

export const INVITATION_PARAM = "invitacion";

/** Para aceptar una invitación con una cuenta que ya existe. */
export const invitedLoginPath = (code: string) =>
  `${LOGIN_PATH}?${INVITATION_PARAM}=${code}`;

/** Adonde se llega con la sesión abierta. */
export const HOME_PATH = "/";
