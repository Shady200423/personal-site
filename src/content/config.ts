import { defineCollection, z } from "astro:content";

const categories = [
  "AI and Society",
  "Communication Theory",
  "Research Notes",
  "Media Analysis"
] as const;

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()),
    category: z.enum(categories),
    lang: z.enum(["en", "it"]),
    coverImage: z.string().optional()
  })
});

export const collections = { blog };
