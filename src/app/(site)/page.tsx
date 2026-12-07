import Link from "next/link";
import { AnalyticsPageView } from "@/components/conduit/AnalyticsPageView";
import { siteMetadata } from "@/components/marketing/conduit-site/Content";
import { services } from "@/components/marketing/conduit-site/services";
import s from "@/components/marketing/conduit-site/site.module.css";

export const metadata = siteMetadata("AI integration for service businesses", "/", "Conduit AI builds sales, operations, and knowledge workflows for service businesses.");

export default function Home() {
  return (
    <>
      <AnalyticsPageView />
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <p className={s.kicker}>AI integration for service businesses</p>
          <h1>Make the handoff<br />work.</h1>
          <p>From first inquiry to follow-up, Conduit connects the tools your team already uses.</p>
          <Link href="/contact" className={s.button}>Request a workflow review <span aria-hidden="true">↗︎</span></Link>
        </div>
        <figure className={s.diagram}>
          <figcaption><span>Lead routing</span><span>Workflow example</span></figcaption>
          <div className={s.map}>
            <div className={s.mapInput}><small>INBOUND</small><strong>Quote request</strong></div>
            <div className={s.mapSwitch}><small>CONDUIT</small><strong>Assign an owner</strong></div>
            <div className={s.mapMain}><small>NEXT ACTION</small><strong>Follow-up due</strong></div>
            <div className={s.mapAlt}><small>IF DETAILS ARE MISSING</small><strong>Flag for review</strong></div>
          </div>
          <Link href="/work">See the workflow <span aria-hidden="true">↗︎</span></Link>
        </figure>
      </section>
      <section className={s.homeServices} aria-labelledby="service-heading">
        <div className={s.sectionTitle}><h2 id="service-heading">What we build</h2><Link href="/services">View services <span aria-hidden="true">↗︎</span></Link></div>
        <ul>{services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}><span><strong>{service.title}</strong><span>{service.description}</span></span><span aria-hidden="true">↗︎</span></Link></li>)}</ul>
      </section>
    </>
  );
}
