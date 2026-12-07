import { PageIntro, siteMetadata } from "@/components/marketing/conduit-site/Content";
import { Arrow } from "@/components/marketing/conduit-site/Arrow";
import s from "@/components/marketing/conduit-site/site.module.css";
import { IntakeForm } from "../../intake-form";
import { getIntakeDelivery } from "../../intake-delivery";

export const metadata = siteMetadata("Contact", "/contact", "Discuss an AI integration for your operations.");

const email = "luis@conduitai.io";
const subject = "Conduit AI integration inquiry";
const intro = "Company:\nWorkflow to improve:\nSystems involved:\n\n";
const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(intro)}`;

export default function Contact() {
  const hasFormDelivery = Boolean(getIntakeDelivery());

  return (
    <div className={s.contactPage}>
      <div>
        <PageIntro
          label="Contact"
          title="Discuss an integration."
          description="Share the workflow you want to improve and the systems involved."
        />
        {hasFormDelivery && <a href={mailto}>{email}</a>}
      </div>
      {hasFormDelivery ? (
        <IntakeForm />
      ) : (
        <section className={s.contactEmail} aria-label="Email Conduit">
          <a className={s.button} href={mailto}>Email Conduit <Arrow /></a>
          <p>{email}</p>
        </section>
      )}
    </div>
  );
}
