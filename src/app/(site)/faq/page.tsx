import Link from "next/link";
import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("FAQs", "/faq", "Answers about how Conduit AI projects work, what they cost, and what you keep.");
const questions = [
  ["Who is Conduit for?", "Service businesses that have repeatable work such as routing inquiries, updating project reports, or answering the same internal questions."],
  ["Do we have to switch software?", "We start with your existing tools. If an additional tool is needed, we explain why and include it in the written scope."],
  ["How does the one-week sample work?", "For a good fit, we agree on one example and test it with sample data. You can review it before deciding whether to commission an implementation."],
  ["What does an implementation cost?", "A single workflow starts at $3,500. Once we know the tools, permissions, and handoff requirements, we quote the project in writing."],
  ["Do you work remotely?", "Yes. Conduit is based in West Palm Beach and serves clients remotely throughout the U.S."],
  ["Can someone on our team approve AI outputs?", "Yes. We can put a review step before a message goes out or a report is published, and agree which exceptions require a person."],
  ["Who owns the system after handoff?", "We agree on accounts, deliverables, access, and ongoing support in the written scope. We generally set up integrations in the client’s tools."],
];
export default function FAQ() {
  return <><PageIntro label="FAQs" title="Good questions." description="What to expect before starting a Conduit AI project." /><div className={s.faq}>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p>See <Link href="/trust">data and security</Link> for how we scope access and review.</p></div><ContactStrip /></>;
}
