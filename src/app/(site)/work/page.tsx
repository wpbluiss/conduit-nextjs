import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import Link from "next/link";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { WorkflowExample } from "../../workflow-example";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Our work", "/work", "Walk through an example of a service-business quote workflow.");
export default function Work() {
  return <><PageIntro label="Our work" title="From inquiry to follow-up." description="See how an inquiry moves from intake to decision. Sample data." /><div className={s.demo}><WorkflowExample /></div><div className={s.prose}><Link href="/customers/lunaro">See Lunaro’s document workflow <Arrow /></Link></div><ContactStrip title="Discuss your operations" /></>;
}
