import { LegalDocument, siteMetadata } from "@/components/marketing/conduit-site/Content";

export const metadata = siteMetadata("Privacy Policy", "/legal/privacy", "How Conduit handles website inquiries and existing app data.");

const PILLARS = [
  {
    title: "What we collect",
    body: "Account information (email, name), workspace configuration (business type, description), conversations and messages with AI employees, Memory entries you create, usage data (feature interactions, session duration), and billing records. We collect only what is needed to run the Service.",
  },
  {
    title: "Access and protection",
    body: "The app uses authentication and account-level access controls. Project access and handling requirements are defined for each engagement.",
  },
  {
    title: "How we use it",
    body: "To deliver the Praxis service, improve product quality, send transactional communications (receipts, account notices), and respond to support requests. We do not sell your data to third parties. We do not use your conversations to fine-tune external AI models.",
  },
  {
    title: "Your rights",
    body: "You can delete your account at any time from Settings. Deletion removes your account, conversations, Memory entries, and workspace data. Some billing and compliance records may be retained for the minimum period required by applicable law.",
  },
];

const SECTIONS = [
  {
    title: "Website inquiries",
    body: "When you request a workflow review, Conduit receives the contact details and project information you submit. We use this to respond and evaluate your request. The form is delivered to our business inbox through our email provider. Please omit passwords and sensitive records.",
  },
  {
    title: "Third-party services",
    body: "Praxis uses Supabase (database + auth), Vercel (hosting), Stripe (payments), and voice infrastructure for the voice feature. Each provider is bound by its own privacy terms. We share only the minimum data necessary for each service to function.",
  },
  {
    title: "Cookies and tracking",
    body: "Authentication uses session cookies. The website can record basic operational events such as page views or successful requests. Where configured, optional analytics are provided by PostHog and are controlled through the website consent prompt.",
  },
  {
    title: "Data residency",
    body: "Hosting and processing locations depend on the providers and project configuration. Ask Conduit about location requirements before sharing project data.",
  },
  {
    title: "Retention",
    body: "Conversation history and Memory entries are retained for the life of your account and deleted when you delete your account. Aggregated, anonymized usage metrics may be retained indefinitely. Billing records are retained as required by law (typically 7 years).",
  },
  {
    title: "Children's privacy",
    body: "Praxis is not directed at children under 18 and we do not knowingly collect data from children. If you believe a child has provided us with personal data, contact us immediately at support@conduitai.io.",
  },
  {
    title: "Changes to this policy",
    body: "We may update this Privacy Policy from time to time. Material changes will be communicated in the app or by email. Continued use of Praxis after changes take effect constitutes acceptance of the updated policy.",
  },
  {
    title: "Contact",
    body: "Questions about how we handle your data? Email support@conduitai.io or write to Conduit AI, West Palm Beach, FL.",
  },
];


export default function LegalPage() {
  return <LegalDocument title="Privacy Policy" description="How Conduit handles website inquiries and existing app data." sections={[...PILLARS, ...SECTIONS]} draft />;
}
