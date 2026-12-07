import { PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { IntakeForm } from "../../intake-form";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Contact", "/contact", "Request a workflow review with Luis Garcia at Conduit AI.");
export default function Contact() {
  return <div className={s.contactPage}><div><PageIntro label="Contact" title="Show me where work gets stuck." description="Tell me what happens today and what you’d like your team to be able to do." /><a href="mailto:luis@conduitai.io">luis@conduitai.io</a></div><IntakeForm /></div>;
}
