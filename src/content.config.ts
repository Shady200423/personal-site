import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { researchTypes, statuses } from "./lib/taxonomy";

/**
 * Content collections. Every file here is editable in Pages CMS (.pages.yml).
 * Keep field names in sync with .pages.yml when you change a schema.
 */

// Pages CMS writes dates as strings ("2026-05-12"); hand-written YAML may give Date objects.
const date = z.coerce.date();
const optionalDate = z.preprocess((v) => (v === "" || v === null ? undefined : v), z.coerce.date().optional());
const optionalString = z.preprocess((v) => (v === "" || v === null ? undefined : v), z.string().optional());
// References written by Pages CMS may be a bare name or a file path: keep the slug only.
const slugRef = z.string().transform((v) => v.replace(/^.*\//, "").replace(/\.(md|ya?ml|json)$/, ""));
const tags = z.array(z.string()).default([]);
const link = z.object({ label: z.string(), url: z.string() });

const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date,
    updated: optionalDate,
    category: slugRef,
    tags,
    cover: optionalString,
    coverAlt: z.string().default(""),
    // Shown under the cover on the article page: says what the image is (a mockup, an illustration).
    coverCaption: optionalString,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    comments: z.boolean().default(true)
  })
});


const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    type: z.enum(Object.keys(researchTypes) as [keyof typeof researchTypes]),
    status: z.enum(Object.keys(statuses) as [keyof typeof statuses]).default("completed"),
    date,
    abstract: z.string(),
    context: optionalString,
    pdf: optionalString,
    // Bare DOI (e.g. 10.5281/zenodo.25096936), only for work deposited with one; shown in the details and the citation.
    doi: optionalString,
    // 16:9 image shown under the title and as the archive thumbnail; without one, a generated plate.
    cover: optionalString,
    coverAlt: z.string().default(""),
    coverCaption: optionalString,
    tags,
    links: z.array(link).default([]),
    draft: z.boolean().default(false)
  })
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    organisation: optionalString,
    role: z.string(),
    status: z.enum(Object.keys(statuses) as [keyof typeof statuses]),
    start: date,
    end: optionalDate,
    responsibilities: z.array(z.string()).default([]),
    methods: z.array(z.string()).default([]),
    outcomes: z.array(z.string()).default([]),
    tags,
    cover: optionalString,
    coverAlt: z.string().default(""),
    // Optional 4:5 version of the cover for the homepage preview; without it the cover is cropped.
    coverPortrait: optionalString,
    // Covers are black and white like every photo on the site; true shows this project's cover in colour on its page.
    coverColour: z.boolean().default(false),
    // Shown under the cover on the project page: says what the image is (a mockup, an illustration, a chart and its source).
    coverCaption: optionalString,
    gallery: z.array(z.object({ image: z.string(), alt: z.string().default(""), caption: optionalString })).default([]),
    links: z.array(link).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    draft: z.boolean().default(false)
  })
});

const categories = defineCollection({
  loader: glob({ pattern: "**/*.{yml,yaml}", base: "./src/content/categories" }),
  schema: z.object({
    title: z.string(),
    description: z.string().default("")
  })
});

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lede: z.string().default(""),
    interests: z.array(z.string()).default([]),
    now: z.array(z.object({ label: z.string(), text: z.string() })).default([])
  })
});

export const collections = { journal, research, projects, categories, pages };
