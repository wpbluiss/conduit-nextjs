import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import Link from "next/link";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { services } from "@/components/marketing/conduit-site/services";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Services", "/services", "Explore the AI workflows Conduit builds for service businesses.");
export default function Services() {
  return <><PageIntro label="Services" title="Start with one workflow." description="Choose the part of your operation that could use a clearer handoff." /><div className={s.list}>{services.map((service) => <article key={service.slug}><h2><Link href={`/services/${service.slug}`}>{service.title} <Arrow /></Link></h2><p>{service.description}</p></article>)}</div><ContactStrip /></>;
}
