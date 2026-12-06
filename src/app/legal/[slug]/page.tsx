import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/SiteChrome";
import { LEGAL_DOCS, isLegalSlug } from "@/lib/legal";

type LegalPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return { title: "Page not found | Ascent.wtf" };
  const doc = LEGAL_DOCS[slug];
  return {
    title: `${doc.title} | Ascent.wtf`,
    description: doc.intro,
    alternates: { canonical: `/legal/${doc.slug}` },
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const doc = LEGAL_DOCS[slug];

  return (
    <PageShell>
      <div className="status-page doc-page">
        <Link className="status-back" href="/">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to store
        </Link>

        <header className="doc-head">
          <span className="status-kicker">Legal</span>
          <h1>{doc.title}</h1>
          <p>{doc.intro}</p>
          <span className="doc-updated">Last updated 5 December 2026 · Ascent.wtf</span>
        </header>

        <div className="doc-body">
          {doc.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
