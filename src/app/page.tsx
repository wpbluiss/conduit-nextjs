import type { Metadata } from "next";
import { AnalyticsPageView } from "@/components/conduit/AnalyticsPageView";

const title = "Conduit AI | AI integration for South Florida businesses";
const description =
  "Hands-on AI integration for South Florida teams. Start with a two-week pilot for quote requests, customer follow-up, or project updates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://conduitai.io" },
  openGraph: { title, description, url: "https://conduitai.io", siteName: "Conduit AI", type: "website" },
  twitter: { card: "summary", title, description },
};

const industries = [
  {
    name: "Commercial contractors",
    workflow: "Assemble the weekly project update.",
    scope: "Turn field notes into a draft update with open items, owners, and due dates. The project manager reviews it before sharing.",
  },
  {
    name: "Home and commercial services",
    workflow: "Give every quote request an owner.",
    scope: "Capture inquiries from one inbox or form, pull out job details, and queue a callback with a draft reply for your dispatcher.",
  },
  {
    name: "Car washes",
    workflow: "Triage membership and billing questions.",
    scope: "Answer approved questions about plans and locations. Route cancellation and billing requests to the manager who can resolve them.",
  },
  {
    name: "Dental offices",
    workflow: "Reduce repeated front-desk questions.",
    scope: "Start with public information such as hours, directions, and office policies. Route patient and appointment requests to office staff.",
  },
];

const steps = [
  { name: "Capture", detail: "Read an inquiry and pull out the contact, request, and missing details." },
  { name: "Route", detail: "Assign the request to the right person based on your service area and hours." },
  { name: "Draft", detail: "Prepare a reply using your approved policies. Your team reviews it before it goes out." },
];

const contact = "mailto:luis@conduitai.io?subject=Conduit%20AI%20workflow%20pilot";
const button =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#d8edab] px-6 py-3 text-sm font-semibold text-[#172319] hover:bg-[#e6f4c9] focus-visible:outline-2 focus-visible:outline-offset-4";
const section = "mx-auto max-w-6xl px-6 sm:px-10";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f1e8] font-sans text-[#172319]">
      <AnalyticsPageView />
      <div className="bg-[#172319] text-[#f5f4eb]">
        <header className={section}>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/20 py-5">
            <span className="text-xl font-semibold tracking-tight">Conduit AI</span>
            <div className="flex items-center gap-5 text-sm">
              <a href="#industries" className="hover:underline">Industries</a>
              <a href="/blog.html" className="hover:underline">Articles</a>
              <a href="#pilot" className="hover:underline">Pilot</a>
            </div>
          </nav>
        </header>

        <section className={`${section} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]`}>
          <div>
            <p className="text-sm font-medium tracking-wide text-[#d8edab]">On-site and remote across South Florida</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-7xl">
              Follow up faster. Keep your team in control.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e0e6d8]">
              Conduit AI connects the tools you already use to handle quote requests, customer questions, and project updates. We install one workflow, test it with your team, and train the people who will run it.
            </p>
            <a href="#pilot" className={`mt-8 ${button}`}>Plan a two-week pilot</a>
          </div>

          <div className="rounded-3xl border border-white/20 bg-[#202f22] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">From quote request to callback</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#e0e6d8]">Specialized AI steps share one record. Each step has its own job and hands the result to the next.</p>
            <ol className="mt-5 divide-y divide-white/15">
              {steps.map(({ name, detail }) => (
                <li key={name} className="grid gap-1 py-4 sm:grid-cols-[5rem_1fr] sm:gap-3">
                  <strong className="text-[#d8edab]">{name}</strong>
                  <span className="text-sm leading-relaxed text-[#e0e6d8]">{detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <section id="industries" className={`${section} scroll-mt-6 py-16 sm:py-20`}>
        <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">What we can set up for your team</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {industries.map(({ name, workflow, scope }) => (
            <article key={name} className="rounded-3xl border border-[#cbd3c2] bg-[#faf9f3] p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#3e5d3d]">{name}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{workflow}</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-[#3f4b3f]">{scope}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pilot" className={`${section} scroll-mt-6 pb-16 sm:pb-20`}>
        <div className="rounded-3xl bg-[#253e2b] p-7 text-[#f5f4eb] sm:p-12">
          <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Start with one workflow</h2>
          <p className="mt-5 max-w-2xl leading-relaxed">
            We map the handoff with your team, connect one intake source and one destination, and agree on a measure like time to callback. The two-week pilot starts once we have access and a designated owner on your team.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed">
            The pilot includes staff training and a handoff. If your team needs a shared AI workspace, we can set it up in an account your business owns.
          </p>
          <a href={contact} className={`mt-7 ${button}`}>Email Luis about a pilot</a>
        </div>
      </section>

      <footer className={`${section} flex flex-wrap justify-between gap-5 border-t border-[#cbd3c2] py-8 text-sm`}>
        <span>Conduit AI LLC · West Palm Beach, Florida</span>
        <div className="flex flex-wrap gap-5">
          <a href="/blog.html" className="hover:underline">Articles</a>
          <a href="mailto:luis@conduitai.io" className="hover:underline">Email</a>
          <a href="/legal/privacy" className="hover:underline">Privacy</a>
        </div>
      </footer>
    </main>
  );
}
