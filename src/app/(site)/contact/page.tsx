import { PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { IntakeForm } from "../../intake-form";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Contact", "/contact", "Discuss an AI integration for your operations.");
export default function Contact() {
  return <div className={s.contactPage}><div><PageIntro label="Contact" title="Discuss an integration." description="Share the workflow you want to improve and the systems involved." /><a href="mailto:luis@conduitai.io">luis@conduitai.io</a></div><IntakeForm /></div>;
}
