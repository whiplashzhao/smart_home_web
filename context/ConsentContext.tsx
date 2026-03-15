"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  type CookieConsentStatus,
  getStoredConsent,
  setStoredConsent,
} from "@/lib/cookie-consent";

type ConsentContextValue = {
  consent: CookieConsentStatus | undefined;
  setConsent: (value: CookieConsentStatus) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsentState] = useState<CookieConsentStatus | undefined>(
    undefined
  );

  useEffect(() => {
    setConsentState(getStoredConsent());
  }, []);

  const setConsent = useCallback((value: CookieConsentStatus) => {
    setStoredConsent(value);
    setConsentState(value);
  }, []);

  return (
    <ConsentContext.Provider value={{ consent, setConsent }}>
      {children}
    </ConsentContext.Provider>
  );
}
