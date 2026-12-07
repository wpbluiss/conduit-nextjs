"use server";

import { revalidatePath } from "next/cache";
import { getCurrentAccount } from "@/lib/conduit/account";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { actions, nextCadence, type Cadence } from "@/lib/sales/cadence";

type State = { status: "idle" | "error" | "saved"; message: string };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fields = "status,cadence_stage,cadence_due_at,cadence_touch_count,cadence_version,cadence_history";

export async function saveTouch(_state: State, form: FormData): Promise<State> {
  const current = await getCurrentAccount();
  if (!current?.account.internal_account) return { status: "error", message: "This follow-up queue is restricted to Conduit’s internal workspace." };

  const lead = String(form.get("lead") ?? "");
  const id = String(form.get("request_id") ?? "");
  const action = actions.find((value) => value === form.get("action"));
  const note = String(form.get("note") ?? "").trim();
  const version = Number(form.get("version"));
  if (!uuid.test(lead) || !uuid.test(id) || !action || note.length > 1200 || !Number.isSafeInteger(version) || version < 0) {
    return { status: "error", message: "Select a valid action and keep notes under 1,200 characters." };
  }

  const db = await createSupabaseServerClient();
  const { data, error } = await db.from("sales_leads").select(fields)
    .eq("account_id", current.account.id).eq("id", lead).maybeSingle<Cadence & { status: string }>();
  if (error || !data) return { status: "error", message: "The lead could not be loaded." };
  if (data.cadence_history.some((entry) => entry.id === id)) return { status: "saved", message: "Activity already saved." };

  const refresh: State = { status: "error", message: "Someone updated this lead. Refresh the page before trying again." };
  if (version !== data.cadence_version) return refresh;

  if (data.status === "dead" && action !== "opted_out") {
    return { status: "error", message: "This lead was discarded." };
  }

  const updates = nextCadence(data, { id, action, note, at: new Date().toISOString() });
  if (!updates) return { status: "error", message: "That action is no longer available for this lead." };

  const status = updates.cadence_stage === "opted_out" || updates.cadence_stage === "closed"
    ? "dead" : updates.cadence_stage === "follow_up" ? "contacted" : "qualified";
  const saved = await db.from("sales_leads").update({ ...updates, status, updated_at: new Date().toISOString() })
    .eq("account_id", current.account.id).eq("id", lead).eq("cadence_version", version).eq("status", data.status)
    .select("id").maybeSingle();
  if (saved.error) return { status: "error", message: "The activity could not be saved. Try again." };
  if (!saved.data) return refresh;

  revalidatePath("/app/team/sales");
  return { status: "saved", message: "Activity saved." };
}

export async function addProspect(_state: State, form: FormData): Promise<State> {
  const current = await getCurrentAccount();
  if (!current?.account.internal_account) return { status: "error", message: "This follow-up queue is restricted to Conduit’s internal workspace." };

  const read = (name: string) => String(form.get(name) ?? "").trim();
  const business = read("business").replace(/\s+/g, " ");
  const city = read("city");
  const stateCode = read("state").toUpperCase();
  const observation = read("observation");
  const source = read("source");
  const phone = read("phone");
  const invalid: State = { status: "error", message: "Enter the business, city, two-letter state, valid source URL, and a public observation." };
  let sourceUrl: URL;
  try {
    sourceUrl = new URL(source);
  } catch {
    return invalid;
  }
  if (
    !business || business.length > 150 || !city || city.length > 100 ||
    !/^[A-Z]{2}$/.test(stateCode) || observation.length < 12 || observation.length > 1200 ||
    source.length > 500 || !["http:", "https:"].includes(sourceUrl.protocol) ||
    sourceUrl.username || sourceUrl.password || phone.length > 40 ||
    (phone && !/^[0-9+().\- x]+$/i.test(phone))
  ) return invalid;

  const db = await createSupabaseServerClient();
  const { error } = await db.from("sales_leads").insert({
    account_id: current.account.id,
    source: "manual",
    business_name: business,
    vertical: "field_service",
    city,
    state: stateCode,
    phone: phone || null,
    website: sourceUrl.href,
    intent_signal_text: observation,
    raw_payload: { observed_at: new Date().toISOString(), source_url: sourceUrl.href },
  });
  if (error?.code === "23505") return { status: "error", message: "That prospect is already on your manual lead list." };
  if (error) return { status: "error", message: "The prospect could not be saved." };

  revalidatePath("/app/team/sales");
  return { status: "saved", message: "Prospect added to the queue." };
}
