import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { OG_BASE } from "@/lib/site";

const DESCRIPTION =
  "Practical guides to citing Wikipedia: whether you can cite it, how to find its sources, who the author is, which date to use, and how to get a permanent link.";

export const metadata: Metadata = {
  title: "Guides to citing Wikipedia",
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: "/guides",
    title: "Guides to citing Wikipedia",
    description: DESCRIPTION,
  },
};

export default function GuidesPage() {
  return (
    <div className="shell py-12 sm:py-16">
      <section className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Guides to citing Wikipedia
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The questions that come up around a Wikipedia citation, whichever style
          you use. For the rules of a particular style, see the{" "}
          <Link href="/formats" className="underline">
            citation formats
          </Link>
          .
        </p>
      </section>

      <ul className="mx-auto mt-10 grid max-w-3xl gap-3">
        {ARTICLES.map((a) => (
          <li key={a.slug} className="flex">
            <Link href={`/guides/${a.slug}`} className="card flex-1 p-4 text-foreground no-underline">
              <span className="font-semibold">{a.title}</span>
              <span className="mt-1 text-sm leading-relaxed text-muted">{a.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
