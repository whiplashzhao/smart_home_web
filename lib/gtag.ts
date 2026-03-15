export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function gtag(
  command: "config" | "event" | "js",
  targetOrName: string,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined" || !(window as unknown as { gtag?: typeof gtag }).gtag)
    return;
  (window as unknown as { gtag: typeof gtag }).gtag(command, targetOrName, params);
}

export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean | undefined>
) {
  gtag("event", name, params);
}
