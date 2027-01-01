const TITLE_PATTERN = /\u2068\u2068([^\u2066-\u2069]+)\u2069/;

/**
 * Get title of a film or a series from the label of an HBO Max tile.
 *
 * The label contains also position, badges, or episode details. Its parts are wrapped
 * in Unicode directional isolates (U+2068 … U+2069), and the title is the first one
 * which is wrapped twice.
 *
 * @param {string|null} label
 *
 * @return {string|null}
 */
export function parseTitle(label) {
  const match = TITLE_PATTERN.exec(label || '');

  return match && match[1].trim();
}
