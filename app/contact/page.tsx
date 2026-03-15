"use client";

import { useState, useEffect } from "react";
import { CONTACT } from "@/lib/constants";
import { trackEvent } from "@/lib/gtag";

const COOLDOWN_SECONDS = 60;

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    if (status !== "success" || cooldownLeft <= 0) return;
    const t = setInterval(() => {
      setCooldownLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setStatus("idle");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [status, cooldownLeft]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        }),
      });
      if (res.ok) {
        setStatus("success");
        setCooldownLeft(COOLDOWN_SECONDS);
        form.reset();
        setErrorMessage("");
        trackEvent("contact_submit", { page_path: "/contact" });
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(typeof data.error === "string" ? data.error : "Something went wrong. Please try again or WhatsApp us.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again or WhatsApp us.");
      setStatus("error");
    }
  }

  return (
    <div className="pt-20 sm:pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Contact Us
              </h1>
              <p className="mt-6 text-lg text-[var(--muted)]">
                Get in touch for product enquiries, consultations, or support. We’ll respond as soon as we can.
              </p>
              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">Address</p>
                  <p className="mt-1 text-[var(--muted)]">{CONTACT.address}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">Phone</p>
                  <a href={`tel:${CONTACT.phone}`} className="mt-1 block text-[var(--muted)] hover:underline">
                    {CONTACT.phone}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-[var(--muted)] hover:underline">
                    {CONTACT.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">Hours</p>
                  <p className="mt-1 text-[var(--muted)]">{CONTACT.hours}</p>
                </div>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">Send a message</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                By submitting, you agree to our{" "}
                <a href="/privacy" className="underline hover:no-underline">Privacy Policy</a>.
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    className="mt-2 w-full min-h-[44px] rounded-lg border border-sky-200 bg-sky-50/50 px-4 py-3 text-base text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    className="mt-2 w-full min-h-[44px] rounded-lg border border-sky-200 bg-sky-50/50 px-4 py-3 text-base text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-400"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[var(--foreground)]">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={30}
                    className="mt-2 w-full min-h-[44px] rounded-lg border border-sky-200 bg-sky-50/50 px-4 py-3 text-base text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-400"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    maxLength={2000}
                    className="mt-2 w-full min-h-[120px] rounded-lg border border-sky-200 bg-sky-50/50 px-4 py-3 text-base text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-400"
                  />
                </div>
                {status === "success" && (
                  <p className="text-sm font-medium text-green-600">Thank you. We’ll be in touch soon.</p>
                )}
                {cooldownLeft > 0 && (
                  <p className="text-sm text-[var(--muted)]">You can send again in {cooldownLeft}s.</p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-600">{errorMessage}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending" || cooldownLeft > 0}
                  className="touch-target w-full min-h-[48px] rounded-full bg-gradient-to-r from-sky-500 to-sky-600 py-4 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700 disabled:opacity-60"
                >
                  {status === "sending"
                    ? "Sending…"
                    : cooldownLeft > 0
                      ? `Wait ${cooldownLeft}s`
                      : "Send message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
