import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Marked from "@/components/Marked";
import { ARTICLES, getArticle, publishedOn, type ArticleSection } from "@/lib/articles";
import { GUIDES } from "@/lib/formats";
import { sampleCitations } from "@/lib/sample";
import { OG_BASE, SITE_URL } from "@/lib/site";
import { ORGANIZATION_REF } from "@/lib/structured-data";

/** Every article is known at build time; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const article = getArticle((await props.params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/guides/${article.slug}` },
    openGraph: {
      ...OG_BASE,
      type: "article",
      url: `/guides/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: publishedOn(article),
      modifiedTime: publishedOn(article),
    },
  };
}

/** Every style with an in-text form, taken from the generator's own output. */
const inTextRows = () =>
  GUIDES.flatMap((guide) =>
    sampleCitations(guide.citationIds)
      .filter(({ caption, citation }) => caption.startsWith("With a permanent") && citation.inText)
      .map(({ citation }) => ({ guide, citation })),
  );

function InTextTable() {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Style</th>
            <th scope="col" className="px-4 py-3 font-semibold">Form</th>
            <th scope="col" className="px-4 py-3 font-semibold">Where it goes</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {inTextRows().map(({ guide, citation }) => (
            <tr key={citation.id}>
              <td className="px-4 py-3">
                <Link href={`/formats/${guide.slug}`} className="underline">
                  {citation.label}
                </Link>
              </td>
              <td className="px-4 py-3">{citation.inText}</td>
              <td className="px-4 py-3 text-muted">{citation.inTextLabel ?? "In the text"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ section, id }: { section: ArticleSection; id: string }) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
        {section.heading}
      </h2>
      {section.steps && (
        <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {section.paragraphs && (
        <div className="mt-4 space-y-4 leading-relaxed">
          {section.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
      {section.points && (
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {section.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {section.examples?.map((example) => (
        <figure key={example.label} className="card mt-4 p-5">
          <figcaption className="text-sm font-semibold">{example.label}</figcaption>
          <p className="mt-3 break-words font-serif text-[1.0625rem] leading-relaxed">
            <Marked text={example.text} />
          </p>
        </figure>
      ))}
      {section.inTextTable && <InTextTable />}
    </section>
  );
}

export default async function ArticlePage(props: PageProps<"/guides/[slug]">) {
  const article = getArticle((await props.params).slug);
  if (!article) notFound();

  const url = `${SITE_URL}/guides/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}/opengraph-image`,
        inLanguage: "en",
        datePublished: publishedOn(article),
        dateModified: publishedOn(article),
        author: ORGANIZATION_REF,
        publisher: ORGANIZATION_REF,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
          { "@type": "ListItem", position: 3, name: article.shortTitle, item: url },
        ],
      },
    ],
  };

  return (
    <div className="shell py-12 sm:py-16">
      <script
        type="application/ld+json"
        // Static, developer-authored object — no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>{" "}
          <span aria-hidden>›</span>{" "}
          <Link href="/guides" className="hover:text-accent">
            Guides
          </Link>{" "}
          <span aria-hidden>›</span> {article.shortTitle}
        </nav>

        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {article.title}
        </h1>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <p className="eyebrow">The short answer</p>
          <p className="mt-2 text-lg leading-relaxed">{article.answer}</p>
        </div>

        {article.sections.map((section, i) => (
          <Section key={section.heading} section={section} id={`section-${i + 1}`} />
        ))}

        <p className="mt-12">
          <Link href="/" className="underline">
            Cite a Wikipedia article now &rarr;
          </Link>
        </p>

        <section className="mt-12" aria-labelledby="sources">
          <h2 id="sources" className="eyebrow">
            Sources and further reading
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {article.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Formats" className="mt-12">
          <h2 className="eyebrow">Cite Wikipedia in</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/formats/${g.slug}`} className="chip">
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Related guides" className="mt-12 border-t border-border pt-8">
          <h2 className="eyebrow">Keep reading</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {article.related.map((slug) => (
              <li key={slug}>
                <Link href={`/guides/${slug}`} className="chip">
                  {getArticle(slug)?.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/formats" className="chip">
                Citation formats
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </div>
  );
}
