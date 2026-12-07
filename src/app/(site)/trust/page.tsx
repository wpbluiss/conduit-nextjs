import Link from "next/link";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Data and security", "/trust", "See how Conduit scopes project data access, review, and handoff.");
export default function Trust() {
  return <><PageIntro label="Data and security" title="Design access into the workflow." description="We agree on the systems, data, and people a workflow needs before connecting it." /><dl className={s.specs}><div><dt>Sample first</dt><dd>Use approved example records while testing. Keep credentials and sensitive records out of the contact form.</dd></div><div><dt>Scope permissions</dt><dd>Identify each connection and assign responsibility for granting, reviewing, and revoking access.</dd></div><div><dt>Review consequential work</dt><dd>Define where a person reviews output and who handles exceptions before rollout.</dd></div></dl><div className={s.prose}><Link href="/legal/privacy">Read the privacy policy</Link></div><ContactStrip /></>;
}
