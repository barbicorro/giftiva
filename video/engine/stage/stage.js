import { createPalette } from "./colors.js";
import { ease, element, span } from "./motion.js";
import { SCENES } from "./scenes/index.js";

const FONTS = ["800 80px Poppins", "600 40px Poppins", "900 100px Nunito"];
/** Cuánto antes del corte empieza a entrar cada escena. */
const LEAD = 0.14;

const answer = await fetch("/kit.json");
const kit = await answer.json();
kit.color = createPalette(kit.brand);
await Promise.all(FONTS.map((font) => document.fonts.load(font, "¿ñá")));

const stage = document.querySelector("#stage");
const acts = kit.film.scenes.map((scene, index) => {
  const { build, isCut } = SCENES[scene.type];
  const root = element(stage, "scene");
  root.style.zIndex = index;
  if (scene.background) root.style.background = kit.color(scene.background);
  const ribbon = element(stage, "at ribbon");
  ribbon.style.zIndex = index;
  const lead = index === 0 || isCut ? 0 : LEAD;
  return { scene, root, ribbon, lead, draw: build(root, scene, kit) };
});

/** La escena entra desde abajo, con una cinta en el borde. */
function wipe({ scene, root, ribbon, lead }, time) {
  const progress = lead ? span(time, scene.start - lead, 0.34, ease.inOut) : 1;
  const edge = 1920 - progress * 2200;
  root.style.clipPath =
    progress < 1
      ? `polygon(0 ${edge + 90}px, 100% ${edge - 90}px, 100% 100%, 0 100%)`
      : "none";
  ribbon.style.visibility = progress < 1 ? "visible" : "hidden";
  ribbon.style.transform = `translateY(${edge - 60}px) rotate(-9.5deg)`;
}

/** Dibuja un segundo del video, sin depender de lo que había antes. */
window.seek = async (time) => {
  for (const act of acts) {
    const { scene, root, ribbon, lead, draw } = act;
    const isVisible =
      time >= scene.start - lead - 1e-6 && time < scene.end + 0.2;
    root.style.visibility = isVisible ? "visible" : "hidden";
    ribbon.style.visibility = "hidden";
    if (!isVisible) continue;
    wipe(act, time);
    await draw(time - scene.start);
  }
};
window.ready = true;
