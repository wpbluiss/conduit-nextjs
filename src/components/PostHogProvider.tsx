"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { initPostHog, phCapture, updatePostHogConsent } from "@/lib/analytics/posthog";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathname = useRef<string | null>(null);

  useEffect(() => {
    initPostHog();
    window.addEventListener("praxis:consent", updatePostHogConsent);
    window.addEventListener("storage", updatePostHogConsent);
    return () => {
      window.removeEventListener("praxis:consent", updatePostHogConsent);
      window.removeEventListener("storage", updatePostHogConsent);
    };
  }, []);

  useEffect(() => {
    if (pathname !== prevPathname.current) {
      prevPathname.current = pathname;
      phCapture("$pageview", { $current_url: window.location.origin + pathname });
    }
  }, [pathname]);

  return <>{children}</>;
}
