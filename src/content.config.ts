import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const treatments = defineCollection({
  loader: glob({ base: "./src/content/treatments", pattern: "*.md" }),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    navLabel: z.string(),
    title: z.string().max(65),
    description: z.string().min(110).max(165),
    h1: z.string(),
    badge: z.string(),
    intro: z.string(),
    summary: z.string().max(160),
    highlights: z.array(z.string()).min(3).max(4),
    whatsappMessage: z.string(),
    procedure: z.object({
      type: z.enum(["surgical", "noninvasive"]),
      alternateNames: z.array(z.string()).default([]),
    }),
    image: z.object({
      alt: z.string(),
      // Clinic photo shown until src/assets/tratamientos/<id>.{png,jpg,webp} exists.
      fallback: z.enum([
        "waitingRoom",
        "office",
        "facilities",
        "surgery",
        "xray",
        "team",
      ]),
    }),
    doctors: z.array(z.enum(["carmen", "gema"])).default([]),
    showSupportingPhotos: z.boolean().default(true),
    related: z.array(reference("treatments")).default([]),
    faqs: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .min(4),
    updated: z.coerce.date(),
  }),
});

export const collections = { treatments };
