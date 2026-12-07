import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Lunaro", "/customers/lunaro", "A look at document preparation and signature tracking in Lunaro.");
export default function Lunaro() {
  return <><PageIntro label="Product work" title="Lunaro’s document workflow." description="Document preparation, signature requests, and status tracking in one workflow." /><dl className={s.specs}><div><dt>Prepare</dt><dd>Collect the information needed for the document and put it in front of the person doing the review.</dd></div><div><dt>Request a signature</dt><dd>Send the prepared document through the signature workflow.</dd></div><div><dt>Track</dt><dd>Show the status so the operator can see where follow-up is needed.</dd></div></dl><ContactStrip /></>;
}
