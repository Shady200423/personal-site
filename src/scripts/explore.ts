import type { SearchDoc } from "../lib/search-index";

/**
 * Client-side search for /explore/. No dependencies.
 * - Normalises case and accents, maps "artificial intelligence" / "genai" / "llm" to "ai".
 * - Every query term must match (prefix of a word, or one typo for longer terms).
 * - Fields are weighted: title > tags > category > summary > body.
 * - State lives in the URL (?q=&type=&category=&tag=&year=&sort=) so searches can be shared.
 */

type Indexed = SearchDoc & { fields: { title: string[]; tags: string[]; category: string[]; summary: string[]; text: string[] } };

const ALIASES: [RegExp, string][] = [
  [/\bartificial intelligence\b/g, "ai"],
  [/\bgenerative ai\b/g, "ai generative"],
  [/\bgen ?ai\b/g, "ai generative"],
  [/\b(llms?|large language models?|language models?)\b/g, "ai llm"],
  [/\bchatbots?\b/g, "chatbot ai"]
];
const STOP = new Set(["a", "an", "and", "the", "of", "in", "on", "for", "to", "with", "is", "are", "how", "what", "my", "i"]);
const WEIGHTS = { title: 8, tags: 5, category: 3, summary: 2, text: 1 } as const;
const TYPE_LABEL: Record<SearchDoc["type"], string> = { project: "Project", research: "Research", article: "Journal", page: "Page" };

const normalise = (s: string) => {
  let out = s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "");
  for (const [re, rep] of ALIASES) out = out.replace(re, (m) => `${m} ${rep}`);
  return out;
};
const words = (s: string) => normalise(s).split(/[^a-z0-9€]+/).filter(Boolean);
const queryTerms = (q: string) => {
  let n = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  for (const [re, rep] of ALIASES) n = n.replace(re, rep);
  return [...new Set(n.split(/[^a-z0-9€]+/).filter((w) => w && !STOP.has(w)))];
};

function withinOne(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0,
    j = 0,
    edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function termScore(term: string, list: string[]) {
  let best = 0;
  for (const w of list) {
    if (w === term) return 1;
    if (w.startsWith(term)) best = Math.max(best, term.length >= 3 ? 0.8 : 0);
    else if (term.length >= 5 && withinOne(term, w.slice(0, term.length + 1))) best = Math.max(best, 0.5);
    else if (term.length >= 5 && withinOne(term, w)) best = Math.max(best, 0.5);
  }
  return best;
}

function score(doc: Indexed, terms: string[], phrase: string) {
  let total = 0;
  for (const t of terms) {
    let s = 0;
    for (const f of Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]) s += termScore(t, doc.fields[f]) * WEIGHTS[f];
    if (s === 0) return 0; // every term must match somewhere
    total += s;
  }
  if (phrase.length > 3 && normalise(doc.title).includes(phrase)) total += 10;
  return total;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
function highlight(text: string, terms: string[]) {
  const safe = esc(text);
  const t = terms.filter((x) => x.length > 1 && x !== "ai").map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (terms.includes("ai")) t.push("AI\\b", "artificial intelligence");
  if (!t.length) return safe;
  return safe.replace(new RegExp(`\\b(${t.join("|")})`, "gi"), "<mark>$1</mark>");
}

function snippet(doc: SearchDoc, terms: string[]) {
  if (!terms.length) return doc.summary;
  const n = normalise(doc.summary);
  if (terms.some((t) => n.includes(t))) return doc.summary;
  const lower = doc.text.toLowerCase();
  const hit = terms
    .map((t) => lower.search(new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`)))
    .filter((i) => i >= 0)
    .sort((a, b) => a - b)[0];
  if (hit === undefined) return doc.summary;
  const start = Math.max(0, lower.lastIndexOf(" ", Math.max(0, hit - 80)));
  return `${start > 0 ? "… " : ""}${doc.text.slice(start, start + 220).trim()} …`;
}

export function initExplore() {
  const dataEl = document.getElementById("search-data");
  const form = document.querySelector<HTMLFormElement>("#explore-form");
  const list = document.querySelector<HTMLOListElement>("#results");
  const status = document.querySelector<HTMLElement>("#result-status");
  const empty = document.querySelector<HTMLElement>("#no-results");
  if (!dataEl || !form || !list || !status || !empty) return;

  const docs: Indexed[] = (JSON.parse(dataEl.textContent || "[]") as SearchDoc[]).map((d) => ({
    ...d,
    fields: {
      title: words(d.title),
      tags: words(d.tags.map((t) => t.label).join(" ")),
      category: words(d.category),
      summary: words(d.summary),
      text: words(d.text)
    }
  }));

  const q = form.elements.namedItem("q") as HTMLInputElement;
  const category = form.elements.namedItem("category") as HTMLSelectElement;
  const tag = form.elements.namedItem("tag") as HTMLSelectElement;
  const year = form.elements.namedItem("year") as HTMLSelectElement;
  const sort = form.elements.namedItem("sort") as HTMLSelectElement;
  const typeBoxes = [...form.querySelectorAll<HTMLInputElement>('input[name="type"]')];

  // Restore state from the URL
  const params = new URLSearchParams(location.search);
  q.value = params.get("q") ?? "";
  const types = params.getAll("type").flatMap((t) => t.split(","));
  typeBoxes.forEach((b) => (b.checked = types.includes(b.value)));
  const setSelect = (el: HTMLSelectElement, v: string | null) => {
    if (v && [...el.options].some((o) => o.value === v)) el.value = v;
  };
  setSelect(category, params.get("category"));
  setSelect(tag, params.get("tag"));
  setSelect(year, params.get("year"));
  setSelect(sort, params.get("sort"));

  const render = () => {
    const query = q.value.trim();
    const terms = queryTerms(query);
    const phrase = normalise(query).trim();
    const activeTypes = typeBoxes.filter((b) => b.checked).map((b) => b.value);

    let results = docs
      .filter((d) => !activeTypes.length || activeTypes.includes(d.type))
      .filter((d) => !category.value || d.category === category.value)
      .filter((d) => !tag.value || d.tags.some((t) => t.slug === tag.value))
      .filter((d) => !year.value || String(d.year) === year.value)
      .map((d) => ({ d, s: terms.length ? score(d, terms, phrase) : 1 }))
      .filter((r) => r.s > 0);

    const mode = sort.value || (terms.length ? "relevance" : "newest");
    const byDate = (a: SearchDoc, b: SearchDoc) => (b.date ?? "").localeCompare(a.date ?? "");
    results.sort((a, b) =>
      mode === "newest"
        ? byDate(a.d, b.d)
        : mode === "oldest"
          ? byDate(b.d, a.d)
          : mode === "title"
            ? a.d.title.localeCompare(b.d.title)
            : b.s - a.s || byDate(a.d, b.d)
    );

    list.innerHTML = results
      .map(
        ({ d }) => `<li class="result" data-type="${d.type}">
          <p class="r-type"><span class="r-badge">${TYPE_LABEL[d.type]}</span>${esc(d.category)}${d.year ? ` <span aria-hidden="true">/</span> ${d.year}` : ""}</p>
          <h2 class="r-title"><a href="${d.url}">${highlight(d.title, terms)}</a></h2>
          <p class="r-snippet">${highlight(snippet(d, terms), terms)}</p>
          ${
            d.tags.length
              ? `<ul class="r-tags" role="list">${d.tags
                  .slice(0, 5)
                  .map((t) => `<li><a class="pill" href="?tag=${encodeURIComponent(t.slug)}" data-tag="${esc(t.slug)}">${esc(t.label)}</a></li>`)
                  .join("")}</ul>`
              : ""
          }
        </li>`
      )
      .join("");

    const filtered = Boolean(activeTypes.length || category.value || tag.value || year.value);
    const n = results.length;
    status.textContent = n
      ? `${n} ${n === 1 ? "result" : "results"}${query ? ` for “${query}”` : filtered ? " with these filters" : " — everything on the site, newest first"}`
      : "";
    empty.hidden = n > 0;
    const emptyQuery = empty.querySelector<HTMLElement>("[data-empty-query]");
    if (emptyQuery) emptyQuery.textContent = query ? `“${query}”` : "these filters";

    // Mirror state in the URL without adding history entries for every keystroke
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (activeTypes.length) next.set("type", activeTypes.join(","));
    if (category.value) next.set("category", category.value);
    if (tag.value) next.set("tag", tag.value);
    if (year.value) next.set("year", year.value);
    if (sort.value) next.set("sort", sort.value);
    const url = `${location.pathname}${next.toString() ? `?${next}` : ""}`;
    if (url !== location.pathname + location.search) history.replaceState(null, "", url);
  };

  let timer: number | undefined;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = window.setTimeout(render, 120);
  });
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
    list.querySelector("a")?.focus();
  });
  form.addEventListener("reset", () => setTimeout(render));

  // Tag pills inside results filter in place
  list.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-tag]");
    if (!a) return;
    e.preventDefault();
    setSelect(tag, a.dataset.tag ?? null);
    render();
    tag.focus();
  });

  // Suggestion buttons
  document.querySelectorAll<HTMLButtonElement>("[data-suggest]").forEach((b) =>
    b.addEventListener("click", () => {
      q.value = b.dataset.suggest ?? "";
      render();
      q.focus();
    })
  );

  document.querySelector("[data-clear]")?.addEventListener("click", () => {
    form.reset();
    q.value = "";
    setTimeout(() => {
      render();
      q.focus();
    });
  });

  // "/" focuses the search field
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
      e.preventDefault();
      q.focus();
    }
  });

  render();
}
