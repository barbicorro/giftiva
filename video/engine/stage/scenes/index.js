import birthday from "./birthday.js";
import chat from "./chat.js";
import features from "./features.js";
import logo from "./logo.js";
import phone from "./phone.js";
import phones from "./phones.js";
import years from "./years.js";

/**
 * Los tipos de escena. Cada uno tiene:
 *
 * - `build(root, scene, kit)`: arma la escena y devuelve cómo se dibuja en un
 *   segundo dado, sin depender de lo que se dibujó antes.
 * - `sounds(fx, scene, takes)`: sus efectos, con los tiempos de la escena.
 * - `isCut`: entra de golpe, sin la cinta que barre la pantalla.
 */
export const SCENES = { birthday, chat, features, logo, phone, phones, years };
