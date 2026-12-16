/**
 * A title as a slug: lower case, with a dash in place of each whitespace character.
 *
 * With `max`, the finished slug is cut to at most `max` characters. The cut is
 * hard, so it can land in the middle of a word. Any dashes left at the end
 * after the cut are removed, so the result never ends in a dash. Without
 * `max`, nothing is cut. `max` must be a whole number of 1 or more, or a
 * `RangeError` is thrown.
 */
export function slugify(title: string, max?: number): string {
  const slug = title.toLowerCase().replace(/\s/g, '-')
  if (max === undefined) return slug
  if (!Number.isInteger(max) || max < 1) {
    throw new RangeError(`max must be a whole number of 1 or more, got ${max}`)
  }
  return slug.slice(0, max).replace(/-+$/, '')
}
