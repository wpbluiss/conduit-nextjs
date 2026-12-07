import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import Link from "next/link";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Work samples", "/customers", "Explore Conduit AI workflow examples and product work.");
export default function WorkSamples() {
  return <><PageIntro label="Our work" title="See what a build looks like." description="Explore an interactive handoff and an example of product work." /><div className={s.list}><article><h2><Link href="/work">Quote follow-up demo <Arrow /></Link></h2><p>Interactive example with sample lead data.</p></article><article><h2><Link href="/customers/lunaro">Lunaro <Arrow /></Link></h2><p>Document and signature workflow.</p></article></div><ContactStrip /></>;
}
