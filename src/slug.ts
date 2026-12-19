/** Turns a title into a lowercase slug for a branch name, at most `max` characters, never ending in a hyphen. */
export function slug(title: string, max = 40): string {
  return title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-/, "")
    .slice(0, max)
    .replace(/-$/, "");
}
