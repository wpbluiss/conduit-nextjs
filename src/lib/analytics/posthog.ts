"use client";

import posthog from "posthog-js";
import { getCookieConsent } from "@/components/conduit/CookieConsentBanner";

let initialized = false;

export function initPostHog(): void {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || initialized || typeof window === "undefined" || getCookieConsent() !== "accepted") return;
  initialized = true;
  posthog.init(key, {
    api_host: "https://us.i.posthog.com",
    capture_pageview: false,     // manual — fired by PostHogProvider on route change
    capture_pageleave: false,
    autocapture: false,           // opt-in only; prevents accidental PII from click text
    session_recording: { maskAllInputs: true },
    disable_session_recording: true,

  });
}

export function phCapture(
  event: string,
  properties?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || getCookieConsent() !== "accepted") return;
  posthog.capture(event, properties);
}

export function phIdentify(userId: string): void {
  if (typeof window === "undefined") return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || getCookieConsent() !== "accepted") return;
  // Pass the Supabase UUID as the distinct_id — it is opaque and contains no PII.
  posthog.identify(userId);
}

export function phReset(): void {
  if (typeof window === "undefined") return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || getCookieConsent() !== "accepted") return;
  posthog.reset();
}


export function updatePostHogConsent(): void {
  if (getCookieConsent() === "accepted") {
    if (!initialized) initPostHog();
    else posthog.opt_in_capturing();
  } else if (initialized) {
    posthog.opt_out_capturing();
  }
}
