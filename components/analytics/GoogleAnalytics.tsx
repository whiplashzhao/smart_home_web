"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, Suspense } from "react";
import { useConsent } from "@/context/ConsentContext";
import { GA_MEASUREMENT_ID, gtag, trackEvent } from "@/lib/gtag";

function AnalyticsScript() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>
    </>
  );
}

function PageView() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !pathname) return;
    gtag("config", GA_MEASUREMENT_ID, {
      page_path: pathname,
      page_title: typeof document !== "undefined" ? document.title : "",
    });
  }, [pathname]);

  return null;
}

function LinkClickTracker() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const link = target.closest("a");
      const trackButton = target.closest("[data-track]");
      const el = link ?? trackButton;
      if (!el) return;

      const url =
        el.getAttribute("href") ??
        (el as HTMLAnchorElement).href ??
        "";
      const text =
        (el.textContent ?? "").trim().slice(0, 100) || undefined;
      const pagePath =
        typeof window !== "undefined" ? window.location.pathname : "";

      trackEvent("link_click", {
        link_url: url,
        link_text: text,
        page_path: pagePath,
      });
      if (url && url.includes("wa.me")) {
        trackEvent("whatsapp_click", { link_url: url, page_path: pagePath });
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}

export default function GoogleAnalytics() {
  const { consent } = useConsent();

  if (!GA_MEASUREMENT_ID || consent !== "accepted") return null;

  return (
    <Suspense fallback={null}>
      <AnalyticsScript />
      <PageView />
      <LinkClickTracker />
    </Suspense>
  );
}
