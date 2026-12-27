const EXTENSION = /\.\w+$/;
const SEPARATORS = /[-_+\s]+/;
/** Partes que son del sitio y no del nombre, como "MLA", "_JM" o "1398475123". */
const CODE = /^([A-Z]+|\d{5,})$/;
const HAS_LETTER = /\p{L}/u;
/** Con una sola palabra suele ser una sección o un código. */
const WORDS_MIN = 2;

function decode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

const wordsOf = (segment: string): string[] =>
  decode(segment)
    .replace(EXTENSION, "")
    .split(SEPARATORS)
    .filter((word) => word && !CODE.test(word));

/** "/mate-de-calabaza/p/123" es "Mate de calabaza". Null si el link no trae un nombre. */
export function nameFromLink(url: string): string | null {
  const [words] = new URL(url).pathname
    .split("/")
    .map(wordsOf)
    .filter((candidate) => candidate.some((word) => HAS_LETTER.test(word)))
    .toSorted((one, other) => other.length - one.length);
  if (!words || words.length < WORDS_MIN) return null;

  const name = words.join(" ");
  return name.charAt(0).toUpperCase() + name.slice(1);
}
