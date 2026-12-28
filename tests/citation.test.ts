import { describe, expect, it } from "vitest";
import { articleUrl, buildCitations, parseWikipediaLink, permanentUrl, type ArticleInfo } from "@/lib/citation";
import { ARTICLES, getArticle } from "@/lib/articles";
import { FORMAT_HELP } from "@/lib/format-help";
import { GUIDES, guideForCitation } from "@/lib/formats";
import { SAMPLE, sampleCitations } from "@/lib/sample";

describe("parseWikipediaLink", () => {
  it.each([
    ["https://en.wikipedia.org/wiki/Ada_Lovelace", { lang: "en", title: "Ada Lovelace" }],
    ["en.wikipedia.org/wiki/Ada_Lovelace#Early_life", { lang: "en", title: "Ada Lovelace" }],
    ["https://en.m.wikipedia.org/wiki/Moon", { lang: "en", title: "Moon" }],
    ["https://de.wikipedia.org/wiki/K%C3%B6ln", { lang: "de", title: "Köln" }],
    ["https://zh-yue.wikipedia.org/wiki/香港", { lang: "zh-yue", title: "香港" }],
    ["https://en.wikipedia.org/wiki/AC/DC", { lang: "en", title: "AC/DC" }],
    [
      "https://en.wikipedia.org/w/index.php?title=Moon&oldid=1266356498",
      { lang: "en", title: "Moon", oldid: 1266356498 },
    ],
    ["https://en.wikipedia.org/w/index.php?oldid=42", { lang: "en", oldid: 42 }],
    ["  Photosynthesis ", { lang: "en", title: "Photosynthesis" }],
  ])("reads %s", (input, expected) => {
    expect(parseWikipediaLink(input)).toEqual({ oldid: undefined, title: undefined, ...expected });
  });

  it.each(["", "https://example.com/wiki/Moon", "https://www.wikipedia.org/", "https://en.wikipedia.org/"])(
    "rejects %j",
    (input) => expect(parseWikipediaLink(input)).toBeNull(),
  );
});

const info: ArticleInfo = {
  lang: "en",
  title: "Ada Lovelace",
  revisionId: 1234,
  revisionTimestamp: "2024-05-03T14:22:00Z",
};
const accessed = new Date(2026, 9, 19);
const byId = (permalink: boolean) =>
  Object.fromEntries(buildCitations(info, { permalink, accessed }).map((c) => [c.id, c]));

describe("buildCitations", () => {
  it("links the exact revision by default", () => {
    expect(permanentUrl(info)).toBe("https://en.wikipedia.org/w/index.php?title=Ada_Lovelace&oldid=1234");
    expect(byId(true).apa.text).toBe(
      "Ada Lovelace. (2024, May 3). In Wikipedia. https://en.wikipedia.org/w/index.php?title=Ada_Lovelace&oldid=1234",
    );
  });

  it("adds a retrieval date to APA when citing the live article", () => {
    expect(byId(false).apa.text).toBe(
      "Ada Lovelace. (2024, May 3). In Wikipedia. Retrieved October 19, 2026, from https://en.wikipedia.org/wiki/Ada_Lovelace",
    );
  });

  it("formats MLA with abbreviated months and no scheme", () => {
    expect(byId(false).mla.text).toBe(
      "“Ada Lovelace.” Wikipedia, Wikimedia Foundation, 3 May 2024, en.wikipedia.org/wiki/Ada_Lovelace. Accessed 19 Oct. 2026.",
    );
  });

  it("italicises the container and escapes the title", () => {
    const html = buildCitations({ ...info, title: "<b>&" }, { permalink: false, accessed }).find((c) => c.id === "mla")!.html;
    expect(html).toContain("<i>Wikipedia</i>");
    expect(html).toContain("“&lt;b&gt;&amp;.”");
    expect(html).not.toContain("<b>");
  });

  it("doesn't double up a title's own punctuation", () => {
    const apa = buildCitations({ ...info, title: "Who Framed Roger Rabbit?" }, { permalink: false, accessed })[0];
    expect(apa.text.startsWith("Who Framed Roger Rabbit? (2024")).toBe(true);
  });

  it("produces machine-readable BibTeX and RIS", () => {
    const { bibtex, ris } = byId(true);
    expect(bibtex.text).toMatch(/^@misc\{wiki:ada_lovelace_2024,/);
    expect(bibtex.text).toContain('note = "[Online; accessed 19-October-2026]"');
    expect(ris.text.split("\n")[0]).toBe("TY  - ELEC");
    expect(ris.text).toContain("Y2  - 2026/10/19");
  });

  it("builds a cite web template", () => {
    expect(byId(false).wikitext.text).toBe(
      `{{cite web |title=Ada Lovelace |url=${articleUrl(info)} |website=Wikipedia |publisher=Wikimedia Foundation |date=2024-05-03 |access-date=2026-10-19}}`,
    );
  });

  it("follows Chicago 18: a note with the revision's date and time, no s.v.", () => {
    const { chicago } = byId(true);
    expect(chicago.text).toBe(`Wikipedia, “Ada Lovelace,” last modified May 3, 2024, 14:22 (UTC), ${permanentUrl(info)}.`);
    expect(chicago.inText).toBe("Wikipedia, “Ada Lovelace.”");
    expect(byId(false)["chicago-ad"].text).toBe(
      "Wikipedia. 2024. “Ada Lovelace.” Last modified May 3, 2024, 14:22 (UTC). https://en.wikipedia.org/wiki/Ada_Lovelace.",
    );
  });

  it("formats ASA with a retrieval date and the URL in parentheses", () => {
    expect(byId(false).asa.text).toBe(
      "Wikipedia contributors. 2024. “Ada Lovelace.” Wikipedia, The Free Encyclopedia. Retrieved October 19, 2026 (https://en.wikipedia.org/wiki/Ada_Lovelace).",
    );
  });

  it("formats ACS with an ISO access date", () => {
    expect(byId(false).acs.text).toBe(
      "(1) Ada Lovelace. Wikipedia, May 3, 2024. https://en.wikipedia.org/wiki/Ada_Lovelace (accessed 2026-10-19).",
    );
  });

  it("gives CSE an access date only for the live article", () => {
    expect(byId(false).cse.text).toBe(
      "1. Ada Lovelace. Wikipedia, The Free Encyclopedia; [updated 2024 May 3; accessed 2026 Oct 19]. https://en.wikipedia.org/wiki/Ada_Lovelace",
    );
    expect(byId(true).cse.text).toContain("[updated 2024 May 3]. https://");
  });

  it("formats ISO 690", () => {
    expect(byId(true).iso690.text).toBe(
      `Ada Lovelace. In: Wikipedia, The Free Encyclopedia [online]. Wikimedia Foundation, 3 May 2024 [viewed 19 October 2026]. Available from: ${permanentUrl(info)}`,
    );
  });

  it("drops the OSCOLA access date for a persistent link", () => {
    expect(byId(true).oscola.text).toBe(`‘Ada Lovelace’ (Wikipedia, 3 May 2024) <${permanentUrl(info)}>.`);
    expect(byId(false).oscola.text).toBe(
      "‘Ada Lovelace’ (Wikipedia, 3 May 2024) <https://en.wikipedia.org/wiki/Ada_Lovelace> accessed 19 October 2026.",
    );
  });

  it("dates a Bluebook revision and marks the live article last visited", () => {
    expect(byId(true).bluebook.text).toBe(`Ada Lovelace, Wikipedia (May 3, 2024, 14:22 UTC), ${permanentUrl(info)}.`);
    expect(byId(false).bluebook.text).toBe(
      "Ada Lovelace, Wikipedia, https://en.wikipedia.org/wiki/Ada_Lovelace (last visited Oct. 19, 2026).",
    );
    expect(byId(false).bluebook.html.startsWith("<i>Ada Lovelace</i>,")).toBe(true);
  });
});

describe("format guides", () => {
  it("documents every citation the generator produces, once", () => {
    const ids = buildCitations(info, { permalink: true, accessed }).map((c) => c.id);
    for (const id of ids) expect(guideForCitation(id), id).toBeDefined();
    const documented = GUIDES.flatMap((g) => g.citationIds);
    expect(new Set(documented).size).toBe(documented.length);
    expect(documented.every((id) => ids.includes(id))).toBe(true);
  });

  it("has unique slugs", () => {
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
  });
});

describe("format help", () => {
  // The sample revision (31 December 2024, 06:13 UTC) read on 15 January 2025.
  const BLANKS: Record<string, string> = {
    "Article title": "Moon",
    "Permanent link": permanentUrl(SAMPLE),
    "Link without https://": permanentUrl(SAMPLE).replace("https://", ""),
    "No.": "1",
    Year: "2024",
    "HH:MM": "06:13",
    "Year, Month Day": "2024, December 31",
    "Month Day, Year": "December 31, 2024",
    "Mon. Day, Year": "Dec. 31, 2024",
    "Day Mon. Year": "31 Dec. 2024",
    "Day Month Year": "31 December 2024",
    "Year Mon Day": "2024 Dec 31",
    "Month Day, Year read": "January 15, 2025",
    "Mon. Day, Year read": "Jan. 15, 2025",
    "Day Mon. Year read": "15 Jan. 2025",
    "Day Month Year read": "15 January 2025",
    "Year Mon Day read": "2025 Jan 15",
    "YYYY-MM-DD read": "2025-01-15",
  };

  it("covers every guide with its own meta-length lead", () => {
    expect(Object.keys(FORMAT_HELP).sort()).toEqual(GUIDES.map((g) => g.slug).sort());
    const leads = Object.values(FORMAT_HELP).map((h) => h.lead);
    expect(new Set(leads).size).toBe(leads.length);
    for (const lead of leads) expect(lead.length, lead).toBeLessThanOrEqual(165);
  });

  it.each(GUIDES.filter((g) => FORMAT_HELP[g.slug].template).map((g) => [g.slug, g] as const))(
    "%s: the template and comparison match the generator",
    (slug, guide) => {
      const { template, compare } = FORMAT_HELP[slug];
      const id = guide.citationIds[0];
      const permanent = buildCitations(SAMPLE, { permalink: true, accessed: new Date(2025, 0, 15) }).find((c) => c.id === id)!;
      const live = buildCitations(SAMPLE, { permalink: false, accessed: new Date(2025, 0, 15) }).find((c) => c.id === id)!;

      const html = template!
        .replace(/[<>]/g, (c) => (c === "<" ? "&lt;" : "&gt;"))
        .replace(/\{([^}]+)\}/g, (_, blank: string) => (BLANKS[blank] ?? `?${blank}?`).replace(/&/g, "&amp;"))
        .replace(/\*([^*]+)\*/g, "<i>$1</i>");
      expect(html).toBe(permanent.html);

      const first = compare!.first === "Article title" ? "Moon" : compare!.first;
      expect(permanent.text.replace(/^(\[1\]|\(1\)|1\.)? ?[“‘]?/, "").startsWith(first)).toBe(true);
      const accessed = permanent.text.includes("2025") ? "Always" : live.text.includes("2025") ? "Live article only" : "Never";
      expect(compare!.accessed).toBe(accessed);
    },
  );
});

describe("articles", () => {
  it("matches the generator in the German example, apart from the translated title", () => {
    const mond = { lang: "de", title: "Mond", revisionId: 250376565, revisionTimestamp: "2024-11-15T19:29:24Z" };
    const example = getArticle("cite-wikipedia-in-another-language")!.sections.flatMap((s) => s.examples ?? [])[0];
    expect(example.text.replace(" [Moon]", "").replace(/\*/g, "")).toBe(
      buildCitations(mond, { permalink: true, accessed })[0].text,
    );
  });

  it("has unique slugs", () => {
    expect(new Set(ARTICLES.map((a) => a.slug)).size).toBe(ARTICLES.length);
  });

  it("links only to articles that exist, and not to itself", () => {
    for (const article of ARTICLES) {
      for (const slug of article.related) {
        expect(getArticle(slug), slug).toBeDefined();
        expect(slug).not.toBe(article.slug);
      }
    }
  });

  it("gives the same APA in-text example as the generator", () => {
    const article = getArticle("wikipedia-in-text-citation")!;
    const apa = sampleCitations(["apa"])[0].citation;
    expect(article.answer).toContain(apa.inText);
  });
});
