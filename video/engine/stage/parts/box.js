import { clamp, ease, element, mix } from "../motion.js";
import { wrap } from "./paper.js";

/** Un regalo de frente, con la tapa suelta. El origen es el centro del piso. */
export function createBox(parent, { brand, drawings }, { theme, gift }) {
  const c = brand.themes[theme];
  const ribbon = `linear-gradient(90deg,${c.ribbonDark},${c.ribbon} 25%,${c.ribbon} 75%,${c.ribbonDark})`;
  const root = element(parent, "at");
  root.innerHTML = `
    <div data-shadow style="position:absolute;left:-330px;top:-34px;width:660px;height:70px;border-radius:50%;background:#2b1b5259;filter:blur(24px)"></div>
    <div data-glow style="position:absolute;left:-520px;top:-1050px;width:1040px;height:1040px;background:radial-gradient(circle,#fff7d6 0,#ffe28a99 26%,#ffc94d00 68%)"></div>
    <div style="position:absolute;left:-248px;top:-436px;width:496px;height:90px;background:${c.dark};border-radius:16px"></div>
    <div data-content style="position:absolute;left:-230px;top:-660px;width:460px;height:460px">${drawings[gift]}</div>
    <div style="position:absolute;left:-260px;top:-400px;width:520px;height:400px;border-radius:14px 14px 40px 40px;overflow:hidden">${wrap(brand, theme)}
      <div style="position:absolute;left:215px;top:0;width:90px;height:100%;background:${ribbon}"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,#0003,#0000 22%,#fff2 50%,#0000 78%,#0004),linear-gradient(#0005,#0000 16%)"></div></div>
    <div data-lid style="position:absolute;left:-296px;top:-484px;width:592px;height:104px;transform-origin:85% 50%">
      <div style="position:absolute;inset:0;border-radius:24px;overflow:hidden">${wrap(brand, theme)}
        <div style="position:absolute;left:251px;top:0;width:90px;height:100%;background:${ribbon}"></div>
        <div style="position:absolute;inset:0;background:linear-gradient(#fff4,#0000 40%,#0003),linear-gradient(90deg,#0003,#0000 20%,#0000 80%,#0003)"></div></div>
      <div style="position:absolute;left:156px;top:-206px;width:280px;height:280px">${c.bow}</div>
    </div>`;
  const part = (name) => root.querySelector(`[data-${name}]`);

  /** `open`: segundos desde que se abre. Negativo si sigue cerrada. */
  return ({
    x = 540,
    y = 1420,
    scale = 1,
    turn = 0,
    squash = 0,
    open = -1,
    rise = 300,
    grow = 1,
    glow = 0,
    opacity = 1,
  }) => {
    root.style.transform = `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale * (1 + squash * 0.5)}, ${scale * (1 - squash)})`;
    root.style.opacity = opacity;
    const fly = clamp(open / 0.75);
    part("lid").style.transform =
      open < 0
        ? "none"
        : `translate(${fly * 420}px, ${-900 * fly + 620 * fly ** 2}px) rotate(${fly * 105}deg)`;
    part("lid").style.opacity = 1 - clamp((fly - 0.75) / 0.25);
    const up = open < 0 ? 0 : ease.spring(clamp(open / 0.8));
    part("content").style.transform =
      `translateY(${mix(280, -rise, up)}px) scale(${mix(0.4, grow, up)}) rotate(${Math.sin(open * 9) * 7 * Math.exp(-Math.max(0, open) * 3)}deg)`;
    part("content").style.opacity = open < 0 ? 0 : 1;
    part("glow").style.opacity = glow;
  };
}
