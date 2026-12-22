export const PEOPLE_PATH = "/personas";

export const SETTINGS_PATH = "/configuracion";

export const SIZES_ANCHOR = "talles";

export const SIZES_PATH = `${SETTINGS_PATH}#${SIZES_ANCHOR}`;

export const personPath = (id: string) => `${PEOPLE_PATH}/${id}`;
