"use client";

import { useActionState, useEffect } from "react";
import { track } from "@/lib/analytics/track";
import { submitIntake } from "./intake-action";
import styles from "./integration.module.css";

export function IntakeForm() {
  const [state, action, pending] = useActionState(submitIntake, { status: "idle" as const, message: "" });

  useEffect(() => {
    if (state.status === "success") track("project_request_submitted");
  }, [state.status]);

  if (state.status === "success") return <p className={styles.success} role="status">{state.message}</p>;

  return (
    <form action={action} className={styles.form}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Work email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Company<input name="company" autoComplete="organization" maxLength={160} required /></label>
      <label>First project
        <select name="workflow" defaultValue="" required>
          <option value="" disabled>Select a workflow</option>
          <option>Lead and quote intake</option>
          <option>Project and finance reporting</option>
          <option>Team knowledge and documents</option>
          <option>Something else</option>
        </select>
      </label>
      <label className={styles.full}>Project budget
        <select name="budget" defaultValue="Evaluating options">
          <option>Evaluating options</option><option>$3,500–$7,500</option>
          <option>$7,500–$15,000</option><option>$15,000+</option>
        </select>
      </label>
      <label className={styles.full}>What should work better?
        <textarea name="description" rows={4} minLength={15} maxLength={2000} required placeholder="Tell us what happens today and which tools are involved." />
      </label>
      <div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website_url" tabIndex={-1} autoComplete="off" /></label></div>
      <p className={styles.formNote}>Please leave out passwords, financial records and patient information.</p>
      {state.status === "error" && <p className={styles.formError} role="alert">{state.message}</p>}
      <button className={styles.button} type="submit" disabled={pending}>{pending ? "Submitting…" : "Send project request"}</button>
    </form>
  );
}
