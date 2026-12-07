import Link from "next/link";
import { AnalyticsPageView } from "@/components/conduit/AnalyticsPageView";
import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import { siteMetadata } from "@/components/marketing/conduit-site/Content";
import s from "@/components/marketing/conduit-site/site.module.css";

export const metadata = siteMetadata("AI operations for multi-location businesses", "/", "Conduit AI connects intake, follow-up, and reporting across locations so operations leaders can see what needs attention.");

const locations = [
  ["North", "Quote request", "Assigned"],
  ["Central", "Service follow-up", "Due today"],
  ["South", "Weekly report", "Ready"],
] as const;

const capabilities = [
  ["/services/sales-workflows", "Intake and follow-up"],
  ["/services/operations-reporting", "Operations reporting"],
  ["/services/internal-knowledge", "Team knowledge"],
] as const;

export default function Home() {
  return (
    <>
      <AnalyticsPageView />
      <section className={s.hero}>
        <div className={s.heroCopy}>
          <p className={s.kicker}>AI integration for multi-location businesses</p>
          <h1>Run every location<br />to the same standard.</h1>
          <p>Connect intake, follow-up, and reporting across locations. See what needs attention and who owns it.</p>
          <Link href="/contact" className={s.button}>Discuss an integration <Arrow /></Link>
        </div>
        <figure className={s.portfolio}>
          <figcaption><strong>Operations overview</strong><span>Illustrative workflow</span></figcaption>
          <table>
            <thead><tr><th scope="col">Location</th><th scope="col">Activity</th><th scope="col">Status</th></tr></thead>
            <tbody>{locations.map(([location, activity, status]) => (
              <tr key={location}><th scope="row">{location}</th><td>{activity}</td><td><span data-due={status === "Due today"}>{status}</span></td></tr>
            ))}</tbody>
          </table>
          <Link href="/work">See the workflow <Arrow /></Link>
        </figure>
      </section>
      <section className={s.homeServices} aria-label="Integration services">
        <ul>{capabilities.map(([href, title]) => <li key={href}><Link href={href}><strong>{title}</strong><Arrow /></Link></li>)}</ul>
      </section>
    </>
  );
}
