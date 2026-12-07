import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnalyticsPageView } from "@/components/conduit/AnalyticsPageView";
import { IntakeForm } from "./intake-form";
import styles from "./integration.module.css";

const title = "Conduit AI | AI Integration for Service Businesses";
const description = "Founder-led AI integration for service teams across the U.S. Connect your inbox, documents and reporting. Start with one workflow from $3,500.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://conduitai.io/" },
  openGraph: { title, description, url: "https://conduitai.io/", siteName: "Conduit AI", type: "website" },
  twitter: { card: "summary", title, description },
};

const industries = [
  { name: "Contractors & field service", detail: "Turn quote requests into assigned jobs and field notes into client-ready updates." },
  { name: "Car washes & multi-location teams", detail: "Route membership, billing and location requests with the right policies and handoff owner." },
  { name: "Dental front offices", detail: "Handle approved questions about hours, locations and office policies. Keep patient-specific requests with staff." },
];

const stages = [
  { name: "Read", detail: "Pull the request from one approved inbox, form or folder." },
  { name: "Route", detail: "Use your business rules to assign an owner and surface exceptions." },
  { name: "Draft", detail: "Prepare a reply, report or document from approved sources." },
  { name: "Review", detail: "Give your team a queue to check, edit and approve the result." },
];

export default function Home() {
  return (
    <div className={styles.site}>
      <AnalyticsPageView />
      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" aria-label="Conduit AI home"><Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={186} height={33} priority /></Link>
          <nav aria-label="Main navigation">
            <a href="#workflows">Workflows</a><a href="#engagements">Engagements</a>
            <a className={styles.navCta} href="#start">Start a project</a>
          </nav>
        </div>
      </header>
      <main>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>Founder-led AI integration</p>
            <h1>Put AI to work<br className={styles.desktopBreak} /> in your business.</h1>
            <p className={styles.intro}>Connect the inboxes, files and reports your team already uses. I build the workflows that move work forward and give your team the final say.</p>
            <div className={styles.heroActions}><a href="#start" className={styles.button}>Start a project <span aria-hidden="true">↗</span></a><a href="#workflows" className={styles.textLink}>See how it works</a></div>
            <p className={styles.byline}>Luis Garcia · Remote implementation across the U.S.</p>
          </div>
          <div className={styles.panel}>
            <p className={styles.panelTitle}>Where we can start</p>
            <dl>
              <div><dt>Operations</dt><dd>Requests → assigned work</dd></div>
              <div><dt>Finance</dt><dd>Approved data → weekly reports</dd></div>
              <div><dt>Team knowledge</dt><dd>Files → answers, docs and slides</dd></div>
            </dl>
          </div>
        </section>
        <section className={styles.section} id="workflows">
          <p className={styles.kicker}>How it works</p>
          <h2>Give each step a job.</h2>
          <p className={styles.sectionIntro}>A workflow can use several AI agents for different steps, with business rules and approvals connecting them. Your team can see what happened and pick up the work when something needs a judgment call.</p>
          <ol className={styles.steps}>{stages.map(({ name, detail }) => <li key={name}><h3>{name}</h3><p>{detail}</p></li>)}</ol>
          <div className={styles.industries}>{industries.map(({ name, detail }) => <article key={name}><h3>{name}</h3><p>{detail}</p></article>)}</div>
        </section>
        <section className={styles.section} id="engagements">
          <p className={styles.kicker}>Engagements</p>
          <h2>Start with one workflow.</h2>
          <div className={styles.offers}>
            <article>
              <h3>Workflow pilot</h3><p className={styles.price}>$3,500</p>
              <p>One workflow, up to two connected tools and one approval owner. Includes implementation, a test against sample requests, team training and handoff.</p>
              <p className={styles.offerMeta}>Target delivery in two weeks once access and sample data are ready.</p>
            </article>
            <article>
              <h3>Operations integration</h3><p className={styles.price}>$10,000–$20,000+</p>
              <p>Scoped for teams that need several workflows, role-based access, cross-team handoffs or reporting across locations.</p>
              <p className={styles.offerMeta}>Fixed proposal after reviewing the tools, data and rollout.</p>
            </article>
          </div>
        </section>
        <section className={styles.section} id="work-samples">
          <p className={styles.kicker}>Work samples</p><h2>Systems we’ve built.</h2>
          <div className={styles.offers}>
            <article><h3>Booking and dashboard</h3><p>A client booking flow paired with a staff dashboard for managing appointments.</p></article>
            <article><h3>Document and signature workflow</h3><p>A workflow for preparing documents, sending signature requests and tracking their status.</p></article>
          </div>
        </section>
        <section className={styles.intake} id="start">
          <div><p className={styles.kicker}>Project intake</p><h2>What should work better?</h2><p>Tell me which process you want to improve. I’ll review it and follow up with a starting scope and, if it’s a fit, a time to talk.</p><a href="mailto:luis@conduitai.io" className={styles.textLink}>luis@conduitai.io</a></div>
          <IntakeForm />
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" aria-label="Conduit AI home"><Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={145} height={26} /></Link>
        <a href="/blog.html">Articles</a><a href="/legal/privacy">Privacy</a>
      </footer>
    </div>
  );
}
