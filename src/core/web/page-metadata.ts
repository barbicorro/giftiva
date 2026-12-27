import { Parser } from "htmlparser2";

/** Los datos que una página publica para otros programas. */
export type PageMetadata = {
  /** Las etiquetas `<meta>`, como las de la vista previa de un link. */
  meta: Map<string, string>;
  /** Los bloques JSON-LD, como los que lee Google. */
  jsonLd: unknown[];
};

const JSON_LD = "application/ld+json";
const CHARSET = /charset=["']?([\w-]+)/i;
/** Hasta dónde puede estar el `<meta charset>`, según el estándar. */
const CHARSET_BYTES = 1024;
/** Ninguna página real llega. Una hecha para trabar el servidor se corta acá. */
const DEPTH_MAX = 500;

function decoderFor(charset: string | undefined): TextDecoder {
  try {
    return new TextDecoder(charset);
  } catch {
    return new TextDecoder();
  }
}

/** El texto de una página, con las letras que dice usar. Si no, UTF-8. */
export function decodePage(bytes: Uint8Array, contentType: string): string {
  const start = new TextDecoder("latin1").decode(
    bytes.subarray(0, CHARSET_BYTES),
  );
  const charset = CHARSET.exec(contentType) ?? CHARSET.exec(start);
  return decoderFor(charset?.[1]).decode(bytes);
}

function parseJson(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/** Recorre la página una sola vez y no arma su árbol, que no hace falta. */
export function readMetadata(html: string): PageMetadata {
  const meta = new Map<string, string>();
  const jsonLd: unknown[] = [];
  let script: string | null = null;
  let depth = 0;

  const parser = new Parser({
    onopentag(tag, { property, name, content, type }) {
      depth += 1;
      if (depth > DEPTH_MAX) parser.pause();
      const key = property ?? name;
      if (tag === "meta" && key && content && !meta.has(key)) {
        meta.set(key, content);
      }
      if (tag === "script" && type === JSON_LD) script = "";
    },
    ontext(text) {
      if (script !== null) script += text;
    },
    onclosetag() {
      depth -= 1;
      if (script !== null) jsonLd.push(parseJson(script));
      script = null;
    },
  });
  parser.end(html);
  return { meta, jsonLd };
}

/** "Mate &amp; bombilla" es "Mate & bombilla". */
export function plainText(html: string): string {
  let plain = "";
  new Parser({ ontext: (text) => (plain += text) }).end(html);
  return plain.trim();
}
