import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Approach", "/approach", "See how Conduit scopes, tests, integrates, and hands off a workflow.");
const phases = [
  ["Review the handoff", "Map the inputs, owners, and success criteria."],
  ["Test a sample", "Test one workflow against agreed sample data."],
  ["Build in your tools", "Connect the systems and test exceptions with your team."],
  ["Hand it over", "Document ownership, changes, and how to pause the workflow."],
];
export default function Approach() {
  return <><PageIntro label="Approach" title="A clear path to rollout." description="Clear ownership, acceptance criteria, and rollout plans." /><ol className={s.phases}>{phases.map(([title, body]) => <li key={title}><div><h2>{title}</h2><p>{body}</p></div></li>)}</ol><ContactStrip /></>;
}
