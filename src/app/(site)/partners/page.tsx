import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import { PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Partner referrals", "/partners", "Introduce a business to Conduit AI or ask about a referral arrangement.");
export default function Partners() {
  return <><PageIntro label="Partners" title="Make an introduction." description="Know a service business with a workflow worth fixing? Introduce us or ask about a referral arrangement." /><div className={s.prose}><section><h2>Project referrals</h2><p>Tell us about the company, the workflow, and your relationship. We agree on any commission and conditions in writing before a compensated referral. If you may earn a commission, disclose that when you recommend Conduit.</p><a href="mailto:luis@conduitai.io?subject=Conduit%20partner%20referral" className={s.button}>Email Conduit about a referral <Arrow /></a></section><section><h2>Existing app referral links</h2><p>Continue using the referral URL issued by the app. For help with an existing referral, <a href="mailto:support@conduitai.io?subject=Referral%20support">contact support</a>.</p></section></div></>;
}
