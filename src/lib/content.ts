import { getCollection, type CollectionEntry } from "astro:content";
import { researchTypes, statuses } from "./taxonomy";

export type Project = CollectionEntry<"projects">;
export type Article = CollectionEntry<"journal">;
export type ResearchItem = CollectionEntry<"research">;

const isPublished = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const items = await getCollection("projects", isPublished);
  const rank = { ongoing: 0, completed: 1, planned: 2 } as const;
  return items.sort(
    (a, b) => a.data.order - b.data.order || rank[a.data.status] - rank[b.data.status] || +b.data.start - +a.data.start
  );
}

export async function getArticles() {
  const items = await getCollection("journal", isPublished);
  return items.sort((a, b) => +b.data.date - +a.data.date);
}

export async function getResearch() {
  const items = await getCollection("research", isPublished);
  return items.sort((a, b) => +b.data.date - +a.data.date);
}

export async function getCategories() {
  const items = await getCollection("categories");
  return new Map(items.map((c) => [c.id, c.data]));
}

export const researchTypeLabel = (t: keyof typeof researchTypes) => researchTypes[t];
export const statusLabel = (s: keyof typeof statuses) => statuses[s];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const formatDate = (d: Date) => `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const formatMonth = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export function formatPeriod(start: Date, end?: Date, status?: string) {
  const s = formatMonth(start);
  if (!end) return status === "planned" ? `From ${s}` : `${s} – present`;
  const e = formatMonth(end);
  return s === e ? s : `${s} – ${e}`;
}

export function readingTime(body = "") {
  const words = body.replace(/<[^>]+>|[#*_>`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Plain text excerpt from Markdown, for search and meta descriptions. */
export function plainText(md = "", max = 4000) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|~-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}
