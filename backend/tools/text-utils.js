// Utilidades de texto usadas por el scraper.

export function truncate(value, max) {
  const s = String(value ?? "");
  return s.length <= max
    ? s
    : s.slice(0, max) + `\n[TRUNCADO: ${s.length - max} más]`;
}

export function decodeEntities(value) {
  const named = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
    copy: "©",
    reg: "®",
    ndash: "–",
    mdash: "—",
    hellip: "…",
  };
  return String(value ?? "").replace(
    /&(#x[\da-f]+|#\d+|[a-z]+);/gi,
    (match, entity) => {
      if (entity[0] !== "#") return named[entity.toLowerCase()] ?? match;
      const hex = entity[1]?.toLowerCase() === "x";
      const number = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      if (!Number.isFinite(number) || number < 0 || number > 0x10ffff)
        return " ";
      try {
        return String.fromCodePoint(number);
      } catch {
        return " ";
      }
    },
  );
}
