"use server";

import { createHash } from "node:crypto";

type State = { status: "idle" | "success" | "error"; message: string };

const workflows = ["Lead and quote intake", "Project and finance reporting", "Team knowledge and documents", "Something else"];
const budgets = ["Evaluating options", "$3,500–$7,500", "$7,500–$15,000", "$15,000+"];
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export async function submitIntake(_previous: State, form: FormData): Promise<State> {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const name = read("name");
  const email = read("email").toLowerCase();
  const company = read("company");
  const workflow = read("workflow");
  const budget = read("budget");
  const description = read("description");
  const success: State = { status: "success", message: "Your request is in. Luis will review the workflow and follow up by email." };

  if (read("website_url")) return success;
  if (
    !name || name.length > 100 || !company || company.length > 160 ||
    email.length > 254 || !emailPattern.test(email) ||
    !workflows.includes(workflow) || !budgets.includes(budget) ||
    description.length < 15 || description.length > 2000
  ) {
    return { status: "error", message: "Check the required fields and describe your workflow in 15–2,000 characters." };
  }

  const failure: State = { status: "error", message: "We couldn’t submit your request. Try again or email luis@conduitai.io." };
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONDUIT_INTAKE_FROM_EMAIL ?? process.env.RESEND_FROM_EMAIL;
  if (!key || !from) return failure;

  const message = [
    `Name: ${name}`, `Work email: ${email}`, `Company: ${company}`,
    `Workflow: ${workflow}`, `Budget: ${budget}`, "", description,
  ].join("\n");
  const submissionKey = createHash("sha256").update(message).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `conduit-intake/${submissionKey}`,
      },
      body: JSON.stringify({
        from,
        to: ["luis@conduitai.io"],
        reply_to: email,
        subject: `Conduit AI workflow request: ${workflow}`,
        text: message,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return success;
    console.error("[conduit-intake] Email provider returned", response.status);
  } catch {
    console.error("[conduit-intake] Email provider unavailable");
  }
  return failure;
}
