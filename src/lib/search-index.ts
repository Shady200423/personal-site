import { getEntry } from "astro:content";
import { cv, research as researchPage } from "./data";
import { getArticles, getCategories, getProjects, getResearch, plainText, researchTypeLabel, slugify } from "./content";

export type SearchDoc = {
  type: "project" | "research" | "article" | "page";
  title: string;
  summary: string;
  url: string;
  category: string;
  tags: { slug: string; label: string }[];
  year: number | null;
  date: string | null;
  text: string;
};

const tagList = (tags: string[]) => tags.map((t) => ({ slug: slugify(t), label: t }));

/** Everything searchable on the site, built at compile time and embedded in /explore/. */
export async function buildSearchIndex(): Promise<SearchDoc[]> {
  const [projects, research, articles, categories, about] = await Promise.all([
    getProjects(),
    getResearch(),
    getArticles(),
    getCategories(),
    getEntry("pages", "about")
  ]);

  const docs: SearchDoc[] = [
    ...projects.map((p) => ({
      type: "project" as const,
      title: p.data.title,
      summary: p.data.summary,
      url: `/work/${p.id}/`,
      category: p.data.kind,
      tags: tagList(p.data.tags),
      year: (p.data.end ?? p.data.start).getUTCFullYear(),
      date: (p.data.end ?? p.data.start).toISOString().slice(0, 10),
      text: plainText(
        [p.data.role, p.data.organisation, ...p.data.responsibilities, ...p.data.methods, ...p.data.outcomes, p.body].join(" ")
      )
    })),
    ...research.map((r) => ({
      type: "research" as const,
      title: r.data.title,
      summary: r.data.abstract,
      url: `/research/${r.id}/`,
      category: researchTypeLabel(r.data.type),
      tags: tagList(r.data.tags),
      year: r.data.date.getUTCFullYear(),
      date: r.data.date.toISOString().slice(0, 10),
      text: plainText([r.data.context, r.body].join(" "))
    })),
    ...articles.map((a) => ({
      type: "article" as const,
      title: a.data.title,
      summary: a.data.subtitle,
      url: `/journal/${a.id}/`,
      category: categories.get(a.data.category)?.title ?? "Journal",
      tags: tagList(a.data.tags),
      year: a.data.date.getUTCFullYear(),
      date: a.data.date.toISOString().slice(0, 10),
      text: plainText(a.body)
    }))
  ];

  if (about) {
    docs.push({
      type: "page",
      title: "About me",
      summary: about.data.lede,
      url: "/about/",
      category: "Page",
      tags: tagList(about.data.interests),
      year: null,
      date: null,
      text: plainText(about.body)
    });
  }
  docs.push(
    {
      type: "page",
      title: "Curriculum vitae",
      summary: cv.summary,
      url: "/cv/",
      category: "Page",
      tags: [],
      year: null,
      date: null,
      text: plainText(
        [...cv.education, ...cv.experience].map((e) => `${e.title} ${e.organisation} ${e.details.join(" ")}`).join(" ") +
          " " +
          cv.courses.join(" ") +
          " " +
          cv.skills.flatMap((s) => s.items.map((i) => i.name)).join(" ")
      )
    },
    {
      type: "page",
      title: "Research interests",
      summary: researchPage.intro,
      url: "/research/",
      category: "Page",
      tags: tagList(researchPage.interests.map((i) => i.title)),
      year: null,
      date: null,
      text: plainText(researchPage.interests.map((i) => `${i.title} ${i.note}`).join(" ") + " " + researchPage.questions.join(" "))
    }
  );
  return docs;
}
