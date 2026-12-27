import { lookup } from "node:dns";
import { isIP, type LookupFunction } from "node:net";

import { Agent, buildConnector } from "undici";

import { isPublicAddress } from "./is-public-address";

const BLOCKED = "Esa dirección no es pública";
/** Vacío es el puerto de siempre. */
const WEB_PORTS = new Set(["", "80", "443"]);

/** Resuelve un nombre y descarta las direcciones que no son públicas. */
const lookupPublic: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) {
      callback(error, []);
      return;
    }
    const allowed = addresses.filter(({ address }) => isPublicAddress(address));
    callback(allowed.length > 0 ? null : new Error(BLOCKED), allowed);
  });
};

// `autoSelectFamily` pide todas las direcciones, que es lo que da `lookupPublic`.
const connect = buildConnector({
  lookup: lookupPublic,
  autoSelectFamily: true,
});

/**
 * Para abrir links que escribe una persona. La revisión está en la conexión, y
 * no antes, porque un link puede redirigir o un nombre cambiar de dirección.
 */
export const publicWeb = new Agent({
  connect(options, callback) {
    const host = options.hostname.replaceAll(/^\[|\]$/g, "");
    // Una IP escrita en el link no pasa por `lookup`.
    const isAllowed = isIP(host) === 0 || isPublicAddress(host);
    if (isAllowed && WEB_PORTS.has(options.port)) {
      connect(options, callback);
    } else {
      callback(new Error(BLOCKED), null);
    }
  },
});
