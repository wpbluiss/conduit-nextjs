import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("About", "/about", "Meet Luis Garcia, founder of Conduit AI in West Palm Beach, Florida.");
export default function About() {
  return <><PageIntro label="About Conduit" title="Meet Luis Garcia." description="Founder and integration lead. Based in West Palm Beach, working with service businesses across the U.S." /><div className={s.prose}><section><h2>Built from field experience.</h2><p>My background is in commercial fire alarm field service. I’ve seen how much of a job depends on the quality of each handoff, from the original request to the final report. That’s the work I focus on at Conduit.</p></section><section><h2>Work with the person building it.</h2><p>I lead the workflow review, implementation, and team handoff. We agree on what success looks like and test it together before rollout.</p></section></div><ContactStrip /></>;
}
