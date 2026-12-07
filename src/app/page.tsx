import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnalyticsPageView } from "@/components/conduit/AnalyticsPageView";
import { IntakeForm } from "./intake-form";
import { WorkflowExample } from "./workflow-example";
import styles from "./integration.module.css";

const title = "Conduit AI | AI systems for service businesses";
const description = "Luis Garcia builds practical AI workflows for lead follow-up, project reporting, and internal knowledge. Start with a workflow review.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://conduitai.io/" },
  openGraph: { title, description, url: "https://conduitai.io/", siteName: "Conduit AI", type: "website" },
  twitter: { card: "summary", title, description },
};

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 11 11 3M4 3h7v7" /></svg>;
}

export default function Home() {
  return (
    <div className={styles.site}>
      <AnalyticsPageView />
      <header className={styles.header}>
        <div className={styles.frame}>
          <Link href="/" aria-label="Conduit AI home">
            <Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={174} height={31} priority />
          </Link>
          <nav aria-label="Main navigation">
            <a href="#workflows">See the workflow</a>
            <a href="#engagements">Ways to work</a>
            <a className={styles.headerCta} href="#start">Talk to Luis <Arrow /></a>
          </nav>
        </div>
      </header>
      <main>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroCopy}>
            <p className={styles.dateline}>AI integration for service businesses</p>
            <h1 id="home-title">Your leads<br />have a <em>next step.</em></h1>
            <p className={styles.lede}>
              I’m Luis Garcia. I build systems that turn inquiries into assigned work and give your team a clear view of what’s been handled, what’s due, and who owns it.
            </p>
            <a href="#start" className={styles.button}>Request a workflow review <Arrow /></a>
            <p className={styles.ctaNote}>Bring one process. Leave with a starting scope.</p>
          </div>
          <div className={styles.heroProof} id="workflows">
            <WorkflowExample />
          </div>
        </section>

        <section className={styles.services} aria-labelledby="work-heading">
          <div className={styles.sectionLead}>
            <p className={styles.dateline}>Where we start</p>
            <h2 id="work-heading">The work between the work.</h2>
            <p>Every repeatable handoff is a place to start. We pick one your team can measure and build it into the tools you use.</p>
          </div>
          <dl className={styles.serviceList}>
            <div><dt>Sales follow-up</dt><dd>Give each inquiry an owner and a due date. Draft replies for review and make overdue follow-ups visible.</dd></div>
            <div><dt>Project and finance reporting</dt><dd>Turn approved notes and numbers into a weekly update, a client deck, or an exception list.</dd></div>
            <div><dt>Private team knowledge</dt><dd>Find answers across approved documents. Where the work calls for it, explore a local setup for files and search.</dd></div>
          </dl>
        </section>

        <section className={styles.offerSection} id="engagements" aria-labelledby="offer-heading">
          <div className={styles.offerInner}>
            <div>
              <p className={styles.dateline}>Work directly with Luis</p>
              <h2 id="offer-heading">Prove one workflow.<br />Then build the rest.</h2>
              <p>I came to this work through fire alarm field service. A handoff is only useful when the next person knows what happened and what to do. That’s how I design and test these systems.</p>
            </div>
            <div className={styles.offerDetails}>
              <div><h3>Workflow review</h3><p>Start with a complimentary review. If your process fits, I’ll propose a one-week sample using agreed test data, with no obligation to continue.</p></div>
              <div><h3>Workflow implementation <span>From $3,500</span></h3><p>One scoped workflow installed in your tools, tested with your team and documented for handoff. Broader projects get a separate scope and price.</p></div>
              <a href="#start">Tell me what you’re working on <Arrow /></a>
            </div>
          </div>
        </section>

        <section className={styles.intake} id="start">
          <div className={styles.sectionLead}>
            <p className={styles.dateline}>Project intake</p>
            <h2>What keeps falling through?</h2>
            <p>Describe one recurring task or handoff. I’ll review it and follow up about what to test first.</p>
            <a className={styles.textLink} href="mailto:luis@conduitai.io">luis@conduitai.io</a>
          </div>
          <IntakeForm />
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" aria-label="Conduit AI home"><Image src="/conduit-wordmark-black.png" alt="Conduit AI" width={140} height={25} /></Link>
        <p>West Palm Beach, FL · Remote across the U.S.</p>
        <a href="/blog.html">Articles</a><a href="/legal/privacy">Privacy</a>
      </footer>
    </div>
  );
}
