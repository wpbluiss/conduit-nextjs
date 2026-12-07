ALTER TABLE public.sales_leads
  ADD COLUMN cadence_stage text NOT NULL DEFAULT 'ready'
    CHECK (cadence_stage IN ('ready', 'follow_up', 'replied', 'trial', 'proposal', 'won', 'closed', 'opted_out')),
  ADD COLUMN cadence_due_at timestamptz,
  ADD COLUMN cadence_touch_count integer NOT NULL DEFAULT 0
    CHECK (cadence_touch_count BETWEEN 0 AND 3),
  ADD COLUMN cadence_version integer NOT NULL DEFAULT 0,
  ADD COLUMN cadence_history jsonb NOT NULL DEFAULT '[]'::jsonb
    CHECK (jsonb_typeof(cadence_history) = 'array' AND jsonb_array_length(cadence_history) <= 50);

CREATE INDEX sales_leads_cadence_due_idx
  ON public.sales_leads(account_id, cadence_due_at)
  WHERE cadence_stage = 'follow_up';

CREATE UNIQUE INDEX sales_leads_manual_name_idx
  ON public.sales_leads(account_id, lower(business_name))
  WHERE source = 'manual';
