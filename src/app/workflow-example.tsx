"use client";

import { useState } from "react";
import styles from "./integration.module.css";

const steps = [
  {
    label: "Intake",
    title: "A quote request comes in.",
    detail: "A property manager asks about quarterly HVAC service. The address and equipment count are missing.",
    record: [["Next move", "Ask for site and equipment details"], ["Owner", "Sales"], ["State", "Needs review"]],
  },
  {
    label: "Follow-up",
    title: "Send a useful follow-up",
    detail: "A draft asks for the two missing details. The seller reviews it and logs the touch. The next task is due three business days later.",
    record: [["Next move", "Check for a reply"], ["Owner", "Sales"], ["State", "Follow-up queued"]],
  },
  {
    label: "Decision",
    title: "A reply moves the deal forward.",
    detail: "The prospect confirms the scope. The follow-up sequence stops and the seller can schedule a call or propose a one-week sample.",
    record: [["Next move", "Prepare the workflow sample"], ["Owner", "Luis Garcia"], ["State", "Ready for review"]],
  },
];

export function WorkflowExample() {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <figure className={styles.proof}>
      <figcaption className={styles.proofTitle}>
        <span>Inside Conduit’s sales workflow</span>
        <span>Interactive example</span>
      </figcaption>
      <div className={styles.stepControls} role="group" aria-label="Sales workflow steps">
        {steps.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.proofBody} aria-live="polite" aria-atomic="true">
        <h2>{step.title}</h2>
        <p>{step.detail}</p>
        <dl>
          {step.record.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      <div className={styles.proofFooter} aria-hidden="true">
        <svg viewBox="0 0 310 42" fill="none">
          <path d="M0 21H82Q104 21 117 12T152 3H310M0 21H82Q104 21 117 30T152 39H310M0 21H310" />
          <circle cx="84" cy="21" r="3" /><circle cx="277" cy="3" r="3" /><circle cx="248" cy="21" r="3" /><circle cx="208" cy="39" r="3" />
        </svg>
      </div>
    </figure>
  );
}
