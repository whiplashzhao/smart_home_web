"use client";

import Link from "next/link";
import { useConsent } from "@/context/ConsentContext";

export default function CookieConsent() {
  const { consent, setConsent } = useConsent();

  if (consent !== null) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] border-t border-sky-200/60 bg-sky-50/95 shadow-[0_-2px_16px_rgba(14,165,233,0.08)] backdrop-blur-sm"
      style={{
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-5 md:flex md:items-center md:justify-between md:gap-6 md:px-8">
        <div className="mb-4 md:mb-0 md:flex-1">
          <h2
            id="cookie-consent-title"
            className="text-sm font-semibold tracking-tight text-[var(--foreground)]"
          >
            Cookie consent
          </h2>
          <p
            id="cookie-consent-desc"
            className="mt-1 text-sm text-[var(--muted)]"
          >
            We use cookies and similar technologies to analyse traffic and improve the site. By choosing &quot;Accept&quot;, you allow analytics. You can change your mind at any time in your browser settings or our{" "}
            <Link
              href="/privacy"
              className="font-medium text-sky-600 underline hover:no-underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setConsent("rejected")}
            className="touch-target min-h-[44px] rounded-full border-2 border-sky-200 bg-white px-5 py-2.5 text-sm font-medium text-sky-800 transition-colors hover:bg-sky-50"
          >
            Only necessary
          </button>
          <button
            type="button"
            onClick={() => setConsent("accepted")}
            className="touch-target min-h-[44px] rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:from-sky-600 hover:to-sky-700"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
