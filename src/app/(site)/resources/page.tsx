import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import Link from "next/link";
import { PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Resources", "/resources", "Articles and resources on sales follow-up, service operations, and working with Conduit.");
export default function Resources() {
  return <><PageIntro label="Resources" title="Useful places to start." description="Selected reading for owners who want to improve a workflow." /><div className={s.list}><article><h2><a href="/blog-virtual-receptionist-vs-voicemail.html">Virtual receptionist vs. voicemail <Arrow /></a></h2><p>Compare ways to handle inbound calls.</p></article><article><h2><a href="/blog-hvac-answering-service-after-hours.html">After-hours intake for HVAC teams <Arrow /></a></h2><p>Consider what happens when a request comes in after closing.</p></article><article><h2><a href="/blog.html">Browse the article archive <Arrow /></a></h2><p>Find older Conduit AI articles.</p></article><article><h2><Link href="/faq">Frequently asked questions <Arrow /></Link></h2><p>Answers about pricing, access, and delivery.</p></article></div></>;
}
