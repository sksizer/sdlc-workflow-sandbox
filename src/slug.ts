/** A title as a slug: lower case, with a dash in place of each run of spaces. */
export function slugify(title: string): string {
  return title.toLowerCase().replace(/ +/g, '-')
}
