import { z } from "astro/zod";
import siteJson from "../data/site.json";
import homeJson from "../data/home.json";
import cvJson from "../data/cv.json";
import researchJson from "../data/research.json";

/** Editable JSON data (Pages CMS "file" entries), validated at build time. */

const link = z.object({ label: z.string(), url: z.string() });
const slug = z.string().transform((v) => v.replace(/^.*\//, "").replace(/\.md$/, ""));

export const site = z
  .object({
    name: z.string(),
    tagline: z.string(),
    editorialName: z.string(),
    description: z.string(),
    url: z.string(),
    location: z.string(),
    email: z.string(),
    profiles: z.array(link),
    cvPdf: z.string().default(""),
    ogImage: z.string()
  })
  .parse(siteJson);

export const home = z
  .object({
    intro: z.string(),
    statement: z.string(),
    featured: z.array(slug),
    invitation: z.object({ title: z.string(), text: z.string(), label: z.string() })
  })
  .parse(homeJson);

const entry = z.object({
  period: z.string(),
  title: z.string(),
  organisation: z.string(),
  group: z.enum(["core", "other"]).default("core"),
  project: z.preprocess((v) => (v === "" || v === null ? undefined : v), slug.optional()),
  details: z.array(z.string()).default([])
});

export const cv = z
  .object({
    summary: z.string(),
    education: z.array(entry),
    courses: z.array(z.string()),
    experience: z.array(entry),
    activities: z.array(z.object({ period: z.string(), title: z.string(), organisation: z.string() })),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.object({ name: z.string(), level: z.string() })) })),
    languages: z.array(z.object({ name: z.string(), level: z.string() })),
    interests: z.array(z.string())
  })
  .parse(cvJson);

export const research = z
  .object({
    intro: z.string(),
    interests: z.array(z.object({ title: z.string(), note: z.string() })),
    questions: z.array(z.string())
  })
  .parse(researchJson);
