/**
 * Polska typografia: jednoliterowe spójniki i przyimki (a, i, o, u, w, z) nie zostają na końcu linii.
 * Używamy w tytułach i leadach. Nie stosuj w treściach sprawdzanych testami słowo w słowo.
 */
export function tieShortWords(text: string): string {
  return text.replace(/(^|[\s\u00A0])([aiouwzAIOUWZ])\s+/g, '$1$2\u00A0').replace(/(^|[\s\u00A0])([aiouwzAIOUWZ])\s+/g, '$1$2\u00A0');
}
