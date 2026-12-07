"use client";

import { useActionState } from "react";
import { actionLabels, availableActions, stageLabels, type Cadence } from "@/lib/sales/cadence";
import { addProspect, saveTouch } from "./follow-up-action";

export type FollowUpLead = Cadence & { id: string; business_name: string; website: string | null; intent_signal_text: string | null; request_id: string };
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "America/New_York" });
const input = "w-full rounded border border-[var(--color-border)] bg-[var(--cx-canvas)] p-2 text-inherit";

function LeadActivity({ lead }: { lead: FollowUpLead }) {
  const [state, submit, pending] = useActionState(saveTouch, { status: "idle" as const, message: "" });
  const allowed = availableActions(lead);

  return (
    <details className="border-t border-[var(--color-border)] py-3">
      <summary className="cursor-pointer">
        <span className="font-semibold">{lead.business_name}</span>
        <span className="ml-3 text-sm">{stageLabels[lead.cadence_stage]}</span>
        {lead.cadence_due_at && <span className="ml-3 text-sm">Due {dateFormat.format(new Date(lead.cadence_due_at))}</span>}
      </summary>
      {lead.intent_signal_text && <p className="mt-3 text-sm">{lead.intent_signal_text}</p>}
      {lead.website && /^https?:\/\//i.test(lead.website) && (
        <a className="text-sm underline" href={lead.website} target="_blank" rel="noopener noreferrer">View prospect source</a>
      )}
      <div className="my-3 flex flex-wrap gap-4 text-sm">
        <p>{lead.cadence_touch_count} of 3 outreach touches</p>
        {lead.cadence_stage === "follow_up" && !lead.cadence_due_at && <p>Sequence finished</p>}
      </div>
      {allowed.length > 0 && (
        <form action={submit} className="mt-3 grid max-w-lg gap-3">
          <input type="hidden" name="lead" value={lead.id} />
          <input type="hidden" name="version" value={lead.cadence_version} />
          <input type="hidden" name="request_id" value={lead.request_id} />
          <label>Action
            <select name="action" defaultValue="" required className={input}>
              <option value="" disabled>Choose an action</option>
              {allowed.map((action) => <option value={action} key={action}>{actionLabels[action]}</option>)}
            </select>
          </label>
          <label>Notes<textarea name="note" className={input} maxLength={1200} rows={2} /></label>
          <button type="submit" disabled={pending} className="btn-primary btn-sz-sm justify-self-start">
            {pending ? "Saving…" : "Save activity"}
          </button>
          {state.status !== "idle" && <p role={state.status === "error" ? "alert" : "status"}>{state.message}</p>}
        </form>
      )}
      {lead.cadence_history.length > 0 && (
        <ol className="mt-4 space-y-2 text-sm" aria-label="Activity history">
          {[...lead.cadence_history].reverse().map(({ id, action, at, note }) => (
            <li key={id}>{dateFormat.format(new Date(at))} · {actionLabels[action]}{note && <p className="whitespace-pre-wrap break-words">{note}</p>}</li>
          ))}
        </ol>
      )}
    </details>
  );
}

function ProspectForm() {
  const [state, action, pending] = useActionState(addProspect, { status: "idle" as const, message: "" });
  return (
    <details className="my-3">
      <summary className="cursor-pointer font-semibold">Add a researched prospect</summary>
      <form action={action} className="mt-3 grid max-w-lg gap-3">
        <label>Business<input name="business" required maxLength={150} className={input} /></label>
        <div className="grid grid-cols-[1fr_90px] gap-3">
          <label>City<input name="city" required maxLength={100} className={input} /></label>
          <label>State<input name="state" required minLength={2} maxLength={2} defaultValue="FL" className={input} /></label>
        </div>
        <label>Published business phone<input name="phone" type="tel" maxLength={40} className={input} /></label>
        <label>Public source URL<input name="source" type="url" required maxLength={500} className={input} /></label>
        <label>What did you observe?<textarea name="observation" required minLength={12} maxLength={1200} rows={2} className={input} /></label>
        <button type="submit" disabled={pending} className="btn-primary btn-sz-sm justify-self-start">
          {pending ? "Adding…" : "Add prospect"}
        </button>
        {state.status !== "idle" && <p role={state.status === "error" ? "alert" : "status"}>{state.message}</p>}
      </form>
    </details>
  );
}

export function FollowUpQueue({ leads, available }: { leads: FollowUpLead[]; available: boolean }) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-6 md:px-8">
      <div className="conduit-card p-4">
        <h2 className="cx-type-xl font-semibold">Conduit follow-up queue</h2>
        <p className="my-2 text-sm">Activity is logged after it happens. Replies and opt-outs clear scheduled follow-ups.</p>
        {!available && <p role="status">The follow-up queue isn’t configured for this deployment.</p>}
        {available && <ProspectForm />}
        {available && leads.length === 0 && <p>No leads in the queue yet.</p>}
        {leads.map((lead) => <LeadActivity key={lead.id} lead={lead} />)}
      </div>
    </section>
  );
}
