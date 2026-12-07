export const services = [
  {
    slug: "sales-workflows",
    title: "Sales workflows",
    description: "Give new inquiries an owner. Keep follow-ups and quotes moving.",
    heading: "Close the gap between an inquiry and a quote.",
    inputs: "Forms, shared inboxes, call notes, and your existing CRM.",
    outcomes: "A prioritized queue, clear handoffs, and suggested replies for your team to review.",
    checks: "Run sample inquiries through the workflow and verify that ownership, due dates, and reply handling behave as agreed.",
  },
  {
    slug: "operations-reporting",
    title: "Operations and reporting",
    description: "Turn field updates into reports your team can use.",
    heading: "Give your team a reliable weekly view.",
    inputs: "Job notes, approved spreadsheets, status updates, and accounting exports.",
    outcomes: "A reviewed weekly report, a list of exceptions, and a trace back to the source.",
    checks: "Reconcile the figures to the agreed source and review exceptions with the person accountable for the report.",
  },
  {
    slug: "internal-knowledge",
    title: "Internal knowledge",
    description: "Help staff find reliable answers in the documents they already use.",
    heading: "Make company knowledge easier to use.",
    inputs: "An approved folder of procedures, templates, or support documents.",
    outcomes: "Source-linked answers, controlled access, and a clear way to flag outdated documentation.",
    checks: "Try real staff questions and confirm each group can access only the material it should see.",
  },
] as const;
