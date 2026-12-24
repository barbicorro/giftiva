/** Un archivo MIDI mínimo: notas en segundos, con un canal por instrumento. */
const TICKS = 1000;

const bytes = (value, size) =>
  Array.from({ length: size }, (_, i) => (value >> (8 * (size - 1 - i))) & 255);

function variable(value) {
  const out = [value & 127];
  for (let rest = value >> 7; rest > 0; rest >>= 7)
    out.unshift((rest & 127) | 128);
  return out;
}

const chunk = (name, data) => [
  ...Buffer.from(name),
  ...bytes(data.length, 4),
  ...data,
];

/** `notes`: { time, note, length, velocity }. `program` sigue el orden de General MIDI. */
export function midi({ program, notes, drums = false }) {
  const channel = drums ? 9 : 0;
  const events = [
    { tick: 0, data: [0xc0 | channel, program] },
    ...notes.flatMap(({ time, note, length, velocity }) => [
      {
        tick: Math.round(time * TICKS),
        data: [0x90 | channel, note, Math.round(velocity)],
      },
      {
        tick: Math.round((time + length) * TICKS),
        data: [0x80 | channel, note, 0],
      },
    ]),
  ].toSorted((a, b) => a.tick - b.tick || a.data[0] - b.data[0]);
  // Un segundo son mil ticks: 1000 ticks por negra, a una negra por segundo.
  const track = [0, 0xff, 0x51, 3, ...bytes(1_000_000, 3)];
  let last = 0;
  for (const { tick, data } of events) {
    track.push(...variable(tick - last), ...data);
    last = tick;
  }
  track.push(0, 0xff, 0x2f, 0);
  return Buffer.from([
    ...chunk("MThd", [...bytes(0, 2), ...bytes(1, 2), ...bytes(TICKS, 2)]),
    ...chunk("MTrk", track),
  ]);
}
