/** A title as a slug: lower case, with a dash in place of each space. */
export function slugify(title: string): string {
  return title.toLowerCase().replaceAll(' ', '-')
}
