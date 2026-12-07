export const actions = ["email", "call", "replied", "trial", "proposal", "won", "closed", "opted_out"] as const;
export type CadenceAction = (typeof actions)[number];
export type CadenceStage = "ready" | "follow_up" | Exclude<CadenceAction, "email" | "call">;

type Entry = { id: string; action: CadenceAction; at: string; note: string };
export type Cadence = {
  cadence_stage: CadenceStage;
  cadence_due_at: string | null;
  cadence_touch_count: number;
  cadence_version: number;
  cadence_history: Entry[];
};

export const actionLabels: Record<CadenceAction, string> = {
  email: "Log email sent",
  call: "Log call attempt",
  replied: "Record reply",
  trial: "Start one-week sample",
  proposal: "Record proposal",
  won: "Mark won",
  closed: "Close opportunity",
  opted_out: "Record opt-out",
};

export const stageLabels: Record<CadenceStage, string> = {
  ready: "Ready to contact",
  follow_up: "Follow-up",
  replied: "Replied",
  trial: "Sample in progress",
  proposal: "Proposal",
  won: "Won",
  closed: "Closed",
  opted_out: "Opted out",
};

const transitions: Record<CadenceStage, CadenceAction[]> = {
  ready: ["email", "call", "replied", "trial", "closed", "opted_out"],
  follow_up: ["email", "call", "replied", "trial", "closed", "opted_out"],
  replied: ["trial", "proposal", "closed", "opted_out"],
  trial: ["proposal", "closed", "opted_out"],
  proposal: ["won", "closed", "opted_out"],
  won: ["opted_out"],
  closed: ["opted_out"],
  opted_out: [],
};

export function availableActions(cadence: Cadence): CadenceAction[] {
  const allowed = transitions[cadence.cadence_stage];
  return cadence.cadence_touch_count >= 3
    ? allowed.filter((action) => action !== "email" && action !== "call")
    : allowed;
}

function businessDaysAfter(now: Date, days: number): string {
  const due = new Date(now);
  while (days > 0) {
    due.setUTCDate(due.getUTCDate() + 1);
    if (due.getUTCDay() !== 0 && due.getUTCDay() !== 6) days -= 1;
  }
  return due.toISOString();
}

export function nextCadence(cadence: Cadence, entry: Entry): Cadence | null {
  if (!availableActions(cadence).includes(entry.action) || cadence.cadence_history.length >= 50) return null;

  const outbound = entry.action === "email" || entry.action === "call";
  const count = cadence.cadence_touch_count + Number(outbound);
  const due = outbound && count < 3 ? businessDaysAfter(new Date(entry.at), count === 1 ? 3 : 4) : null;
  return {
    cadence_stage: entry.action === "email" || entry.action === "call" ? "follow_up" : entry.action,
    cadence_due_at: due,
    cadence_touch_count: count,
    cadence_version: cadence.cadence_version + 1,
    cadence_history: [...cadence.cadence_history, entry],
  };
}
