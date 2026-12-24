/** Lo que no toca una orquesta: graves, subidas, golpes y efectos. */
export const RATE = 48_000;

/** Ruido repetible: la misma película suena siempre igual. */
function createNoise(seed = 7) {
  let state = seed;
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    return state / 2_147_483_648 - 1;
  };
}

export class Track {
  /** Desde dónde se cuentan los tiempos. */
  start = 0;

  constructor(seconds) {
    this.left = new Float32Array(Math.ceil(seconds * RATE));
    this.right = new Float32Array(this.left.length);
    this.noise = createNoise();
  }

  /** La misma pista, con los tiempos contados desde el inicio de una escena. */
  from(start) {
    return Object.assign(Object.create(this), { start });
  }

  /** `sample(t, x)`: segundos desde el inicio y avance de 0 a 1. */
  add(time, length, sample, { gain = 1, pan = 0 } = {}) {
    const start = Math.round((this.start + time) * RATE);
    const total = Math.round(length * RATE);
    for (let i = 0; i < total; i++) {
      const at = start + i;
      if (at < 0 || at >= this.left.length) continue;
      const x = i / total;
      const value = sample(i / RATE, x) * gain;
      const place = typeof pan === "function" ? pan(x) : pan;
      this.left[at] += value * Math.min(1, 1 - place);
      this.right[at] += value * Math.min(1, 1 + place);
    }
  }

  /** Golpe grave que cae de tono. */
  boom(time, gain = 1, { from = 110, to = 34, length = 1.8 } = {}) {
    let phase = 0;
    this.add(
      time,
      length,
      (t) => {
        phase += (to + (from - to) * Math.exp(-t * 14)) / RATE;
        return (
          Math.tanh(1.6 * Math.sin(2 * Math.PI * phase)) *
          Math.exp(-t * (3.2 / length)) *
          Math.min(1, t * 400)
        );
      },
      { gain },
    );
  }

  /** Aire filtrado, de `from` a `to` Hz. Con `shape` se arma una subida o un barrido. */
  air(time, length, { from, to, shape, gain = 1, pan = 0, width = 0.7 }) {
    let low = 0;
    let band = 0;
    this.add(
      time,
      length,
      (_, x) => {
        const f = 2 * Math.sin((Math.PI * from * (to / from) ** x) / RATE);
        const high = this.noise() - low - width * band;
        band += f * high;
        low += f * band;
        return band * shape(x);
      },
      { gain, pan },
    );
  }

  riser(time, length, gain = 1) {
    this.air(time, length, {
      from: 300,
      to: 7000,
      shape: (x) => x ** 2.4,
      gain,
      width: 0.4,
    });
    let phase = 0;
    this.add(
      time,
      length,
      (_, x) => {
        phase += (110 * 2 ** (x * 2)) / RATE;
        return (
          (2 * (phase % 1) - 1 + (2 * ((phase * 1.007) % 1) - 1)) *
          x ** 3 *
          0.22
        );
      },
      { gain },
    );
  }

  whoosh(time, gain = 1, length = 0.5, direction = 1) {
    this.air(time - length / 2, length, {
      from: 500,
      to: 3800,
      shape: (x) => Math.sin(Math.PI * x) ** 2.2,
      gain,
      pan: (x) => direction * (x * 1.4 - 0.7),
    });
  }

  crash(time, gain = 1, length = 2.6) {
    this.air(time, length, {
      from: 7500,
      to: 3500,
      shape: (x) => Math.exp(-x * 5.5),
      gain,
      width: 1.1,
    });
  }

  tap(time, gain = 1) {
    this.add(
      time,
      0.07,
      (t) =>
        Math.sin(2 * Math.PI * 1500 * t) * Math.exp(-t * 90) +
        this.noise() * Math.exp(-t * 500) * 0.5,
      { gain },
    );
  }

  key(time, gain = 1) {
    this.add(
      time,
      0.03,
      (t) =>
        this.noise() * Math.exp(-t * 320) +
        Math.sin(2 * Math.PI * 2300 * t) * Math.exp(-t * 260) * 0.4,
      { gain, pan: this.noise() * 0.3 },
    );
  }

  pop(time, gain = 1, pitch = 520) {
    let phase = 0;
    this.add(
      time,
      0.16,
      (t) => {
        phase += (pitch * (1 + 0.9 * Math.min(1, t * 14))) / RATE;
        return (
          Math.sin(2 * Math.PI * phase) *
          Math.exp(-t * 26) *
          Math.min(1, t * 900)
        );
      },
      { gain },
    );
  }

  /** Campanitas de confirmación. */
  chime(time, notes, gain = 1) {
    for (const [index, note] of notes.entries())
      this.add(
        time + index * 0.09,
        0.9,
        (t) => {
          const w = 2 * Math.PI * 440 * 2 ** ((note - 69) / 12) * t;
          return (
            (Math.sin(w) + 0.35 * Math.sin(w * 2.76) * Math.exp(-t * 9)) *
            Math.exp(-t * 5) *
            Math.min(1, t * 500)
          );
        },
        { gain, pan: index * 0.25 - 0.2 },
      );
  }

  wav() {
    const data = Buffer.alloc(this.left.length * 8);
    for (let i = 0; i < this.left.length; i++) {
      data.writeFloatLE(this.left[i], i * 8);
      data.writeFloatLE(this.right[i], i * 8 + 4);
    }
    const head = Buffer.alloc(44);
    head.write("RIFF", 0);
    head.writeUInt32LE(36 + data.length, 4);
    head.write("WAVEfmt ", 8);
    head.writeUInt32LE(16, 16);
    head.writeUInt16LE(3, 20);
    head.writeUInt16LE(2, 22);
    head.writeUInt32LE(RATE, 24);
    head.writeUInt32LE(RATE * 8, 28);
    head.writeUInt16LE(8, 32);
    head.writeUInt16LE(32, 34);
    head.write("data", 36);
    head.writeUInt32LE(data.length, 40);
    return Buffer.concat([head, data]);
  }
}
