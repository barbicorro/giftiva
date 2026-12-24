const NOTES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHIFTS = { b: -1, "#": 1 };

const lift = (note, floor) => floor + ((((note - floor) % 12) + 12) % 12);

/** Un acorde por su nombre, como "Dm", "Bb" o "F#m": el bajo y tres notas. */
export function chord(name) {
  const [, letter, shift, minor] = /^([A-G])([b#]?)(m?)$/.exec(name) ?? [];
  if (!letter) throw new Error(`No existe el acorde ${name}`);
  const root = NOTES[letter] + (SHIFTS[shift] ?? 0);
  const tones = [root, root + (minor ? 3 : 4), root + 7];
  return {
    bass: lift(root, 33),
    tones: tones.map((note) => lift(note, 58)).toSorted((a, b) => a - b),
  };
}
