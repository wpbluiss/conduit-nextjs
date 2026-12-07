import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import type { Metadata } from "next";
import Link from "next/link";
import s from "./site.module.css";

export function siteMetadata(title: string, path: string, description: string): Metadata {
  const brandedTitle = `${title} | Conduit AI`;
  return { title: brandedTitle, description, alternates: { canonical: path }, openGraph: { title: brandedTitle, description, url: path, siteName: "Conduit AI", type: "website" } };
}

export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <header className={s.pageIntro}>
      <p className={s.kicker}>{label}</p>
      <h1>{title}</h1>
      <p className={s.pageSummary}>{description}</p>
    </header>
  );
}

export function ContactStrip({ title = "Have a workflow in mind?" }: { title?: string }) {
  return <aside className={s.contactStrip}><h2>{title}</h2><Link href="/contact" className={s.button}>Request a workflow review <Arrow /></Link></aside>;
}

export function LegalDocument({ title, description, sections, draft }: {
  title: string;
  description: string;
  sections: ReadonlyArray<{ title: string; body: string }>;
  draft?: boolean;
}) {
  return (
    <>
      <PageIntro label="Legal" title={title} description={description} />
      <article className={s.prose}>
        {draft && <p className={s.notice}>Draft · Pending counsel review</p>}
        {sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}
      </article>
    </>
  );
}
