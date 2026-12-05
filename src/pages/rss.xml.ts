import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "../lib/data";
import { getArticles, getCategories } from "../lib/content";

export async function GET(context: APIContext) {
  const articles = await getArticles();
  const categories = await getCategories();
  return rss({
    title: `${site.editorialName} — ${site.name}`,
    description: "Articles, notes and reflections on communication, technology and society.",
    site: context.site ?? site.url,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.subtitle,
      pubDate: a.data.date,
      link: `/journal/${a.id}/`,
      categories: [categories.get(a.data.category)?.title ?? a.data.category, ...a.data.tags]
    })),
    customData: "<language>en</language>"
  });
}
