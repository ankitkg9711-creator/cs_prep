// Prefix a hand-authored asset path with the configured GitHub Pages base path.
// next/link and next/image already handle basePath — use this only for
// raw <img src>, <a href> to public/ assets, or fetches to static files.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE) return path;
  return `${BASE}${path}`;
}
