"use client";

import { motion } from "framer-motion";
import SocialShare from "@/components/share/SocialShare";
import { SITE_URL } from "@/lib/constants";

const services = [
  {
    title: "Consultation",
    description:
      "We visit your home or discuss your needs remotely to recommend the right products and system design. We consider your budget, existing wiring, and lifestyle so the solution fits you.",
  },
  {
    title: "Installation",
    description:
      "Our technicians handle wiring, mounting, and configuration. We ensure devices are connected to your hub and app so you can start using your smart home the same day.",
  },
  {
    title: "Support & Maintenance",
    description:
      "Get help with troubleshooting, firmware updates, and adding new devices. We offer support plans for peace of mind.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Our Services
          </h1>
          <p className="mt-6 text-base text-[var(--muted)] sm:text-lg">
            From consultation to installation and ongoing support—we’re here for your smart home in Singapore.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl px-4 sm:mt-16 sm:px-6 md:px-8">
          <motion.div
            className="space-y-16"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {services.map((service, i) => (
              <motion.section
                key={service.title}
                variants={item}
                className={`flex flex-col gap-8 md:flex-row md:items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[var(--muted)]">{service.description}</p>
                </div>
                <div className="relative h-48 flex-shrink-0 overflow-hidden rounded-2xl bg-sky-100 md:h-56 md:w-72 flex items-center justify-center text-lg font-medium text-[var(--muted)]">
                  {service.title}
                </div>
              </motion.section>
            ))}
          </motion.div>
        </div>
        <div className="mx-auto mt-20 max-w-4xl px-6 md:px-8">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-8 text-center">
            <h2 className="text-xl font-semibold tracking-tight">
              Ready to get started?
            </h2>
            <p className="mt-2 text-[var(--muted)]">
              Contact us for a consultation or quote.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-8 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700"
            >
              Contact Us
            </a>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-4xl px-6 md:px-8">
          <SocialShare
            url={`${SITE_URL}/services`}
            title="Smart Home Singapore - Our Services"
            description="Consultation, installation, and support for smart homes in Singapore."
          />
        </div>
      </section>
    </div>
  );
}
