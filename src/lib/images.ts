import type { ImageMetadata } from "astro";

/**
 * Cover images uploaded through Pages CMS live in src/assets/media and are stored in
 * front matter as "/src/assets/media/<file>". Resolving them here lets Astro optimise them.
 * Anything else (e.g. /uploads/... or https://...) is returned as a plain URL.
 */
const local = import.meta.glob<{ default: ImageMetadata }>("/src/assets/media/**/*.{jpg,jpeg,png,webp,avif,gif}", {
  eager: true
});

export function resolveImage(path?: string): ImageMetadata | string | undefined {
  if (!path) return undefined;
  const key = path.startsWith("/") ? path : `/${path}`;
  return local[key]?.default ?? path;
}
