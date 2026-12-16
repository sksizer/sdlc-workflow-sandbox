/**
 * A title as a slug: lower case, with a dash in place of each space.
 *
 * With `max`, the finished slug is cut to at most `max` characters. The cut is
 * hard, so it can land in the middle of a word. Any dashes left at the end
 * after the cut are removed, so the result never ends in a dash. Without
 * `max`, nothing is cut. `max` must be a whole number of 1 or more, or a
 * `RangeError` is thrown.
 */
export function slugify(title: string, max?: number): string {
  const slug = title.toLowerCase().replaceAll(' ', '-')
  if (max === undefined) return slug
  if (!Number.isInteger(max) || max < 1) {
    throw new RangeError(`max must be a whole number of 1 or more, got ${max}`)
  }
  return slug.slice(0, max).replace(/-+$/, '')
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Whether the text is a slug: one or more words of ASCII lower-case letters
 * and digits, joined by single dashes.
 *
 * The text is checked as given. Nothing is trimmed or lowered first, so a
 * capital letter, a space, a dash at either end, two dashes in a row, or a
 * trailing newline all give `false`. Anything that is not a string at runtime
 * gives `false` as well.
 */
export function isSlug(text: string): boolean {
  return typeof text === 'string' && SLUG_PATTERN.test(text)
}

/**
 * A slug as a title: a space in place of each dash.
 *
 * Nothing else changes. Case is kept as given, nothing is trimmed, and two
 * dashes in a row give two spaces. The input is not checked, so a text that
 * is not a slug passes through with only its dashes replaced and nothing
 * throws.
 */
export function unslugify(slug: string): string {
  return slug.replaceAll('-', ' ')
}
