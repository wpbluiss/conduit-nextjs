import { ContactStrip, PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";
export const metadata = siteMetadata("Approach", "/approach", "See how Conduit scopes, tests, integrates, and hands off a workflow.");
const phases = [
  ["Review the handoff", "We map what comes in, who handles it, and what a good outcome looks like."],
  ["Test a sample", "For a suitable project, we test one narrow workflow against agreed sample data over one week."],
  ["Build in your tools", "After you approve the scope, we connect the systems, handle exceptions, and verify the real workflow with your team."],
  ["Hand it over", "Your team gets the operating instructions, an owner, and a clear way to pause or change the workflow."],
];
export default function Approach() {
  return <><PageIntro label="Approach" title="A clear path to rollout." description="You work directly with Luis from the first review through handoff." /><ol className={s.phases}>{phases.map(([title, body]) => <li key={title}><div><h2>{title}</h2><p>{body}</p></div></li>)}</ol><ContactStrip /></>;
}
