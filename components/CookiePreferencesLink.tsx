"use client";

import { useConsent } from "@/context/ConsentContext";

export default function CookiePreferencesLink() {
  const { setConsent } = useConsent();

  return (
    <li>
      <button
        type="button"
        onClick={() => setConsent(null)}
        className="text-sm text-[var(--muted)] hover:text-sky-600"
      >
        Cookie preferences
      </button>
    </li>
  );
}
