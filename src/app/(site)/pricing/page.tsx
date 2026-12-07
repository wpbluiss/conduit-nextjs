import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Pricing", "/pricing", "Review the starting scope and pricing for Conduit AI workflow engagements.");
export default function Pricing() {
  return <><PageIntro label="Pricing" title="Price the work up front." description="Every implementation gets a written scope before you commit." /><dl className={s.specs}><div><dt>Workflow review</dt><dd>Complimentary. Bring one recurring task or handoff to discuss.</dd></div><div><dt>Implementation · From $3,500</dt><dd>One scoped workflow, installed and tested in your environment, with training and handoff.</dd></div><div><dt>Broader engagements</dt><dd>Multiple teams, tools, or locations get a separate proposal.</dd></div></dl><ContactStrip /></>;
}
