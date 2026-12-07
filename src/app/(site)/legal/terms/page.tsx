import { LegalDocument, siteMetadata } from "@/components/marketing/conduit-site/Content";

export const metadata = siteMetadata("Terms of Service", "/legal/terms", "Existing app terms and how Conduit scopes integration projects.");

const SECTIONS = [
  {
    title: "Integration projects",
    body: "The website describes Conduit's integration services. Pricing, deliverables, access, and ongoing support for a specific engagement are defined in a separate written scope.",
  },
  {
    title: "1. The service",
    body: "Praxis is an AI workforce platform operated by Conduit AI. By creating an account or using the Service you agree to these Terms. Praxis provides access to AI employees (\"employees\") that assist with sales, marketing, engineering, finance, legal, compliance, HR, and operations tasks.",
  },
  {
    title: "2. Eligibility",
    body: "You must be at least 18 years old and able to form a binding contract. You are responsible for maintaining the confidentiality of your credentials and for all activity that occurs under your account.",
  },
  {
    title: "3. Acceptable use",
    body: "You may not use Praxis to generate content that is unlawful, harmful, or violates third-party rights. You may not attempt to access other users' data, reverse-engineer the platform, circumvent security controls, or use the service for purposes that violate applicable law. We may suspend or terminate accounts that violate these Terms.",
  },
  {
    title: "4. AI employee output",
    body: "Praxis employees generate responses automatically and may be inaccurate, incomplete, or out of date. Output from AI employees is provided for assistance purposes only — it is not a substitute for the judgment of qualified professionals. You are responsible for reviewing all AI-generated output before acting on it.",
  },
  {
    title: "5. Subscriptions and billing",
    body: "Some features require a paid subscription. Prices, billing cycles, and plan limits are shown at the point of purchase. Subscriptions renew automatically until cancelled; you can cancel at any time and retain access through the end of the paid period. Payments are processed by Stripe.",
  },
  {
    title: "6. Data and privacy",
    body: "We collect and process data as described in our Privacy Policy. You retain ownership of your data. We do not sell your data to third parties or use your conversations to train external AI models.",
  },
  {
    title: "7. Account deletion",
    body: "You may delete your account at any time from Settings. Deletion removes your account, conversations, memories, and associated data. Some records may be retained for legal or billing compliance purposes for the minimum period required by law.",
  },
  {
    title: "8. Uptime and availability",
    body: "Praxis is provided \"as is\" without uptime guarantees. We aim for continuous availability but do not warrant that the Service will be uninterrupted or error-free. Planned maintenance will be communicated when possible.",
  },
  {
    title: "9. Disclaimers",
    body: "To the maximum extent permitted by law, Conduit AI is not liable for any indirect, incidental, or consequential damages arising from your use of Praxis or any AI employee output. The Service is provided without warranties of any kind, express or implied.",
  },
  {
    title: "10. Changes to these Terms",
    body: "We may update these Terms from time to time. Material changes will be communicated in the app or by email. Continued use of Praxis after changes take effect constitutes acceptance of the updated Terms.",
  },
  {
    title: "11. Governing law",
    body: "These Terms are governed by the laws of the State of Florida, United States, without regard to conflict of law principles. Disputes will be resolved in the courts of Palm Beach County, Florida.",
  },
  {
    title: "12. Contact",
    body: "Questions about these Terms? Email us at support@conduitai.io.",
  },
];


export default function LegalPage() {
  return <LegalDocument title="Terms of Service" description="Existing app terms and how Conduit scopes integration projects." sections={SECTIONS} draft />;
}
