// id of a project's item on /work. Kept out of lib/projects.ts, which uses fs,
// so the client-side index can import it.
export function workAnchorId(slug: string) {
  return `work-${slug}`;
}
