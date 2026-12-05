import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";

export type Treatment = CollectionEntry<"treatments">;

export async function getTreatments(): Promise<Treatment[]> {
  const entries = await getCollection("treatments");
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function treatmentPath(id: string): string {
  return `/${id}/`;
}

// Treatment artwork: drop src/assets/tratamientos/<treatment-id>.{png,jpg,jpeg,webp}
// and it is picked up automatically (optimised to WebP at build time).
const artwork = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/tratamientos/*.{png,jpg,jpeg,webp}",
  { eager: true },
);

export function treatmentArtwork(id: string): ImageMetadata | undefined {
  const match = Object.entries(artwork).find(([path]) =>
    path.split("/").pop()?.startsWith(`${id}.`),
  );
  return match?.[1].default;
}
