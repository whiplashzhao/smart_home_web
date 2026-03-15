import Link from "next/link";

const faqs = [
  {
    q: "What is a smart home and what can I control?",
    a: "A smart home uses connected devices (lights, locks, climate, sensors, etc.) that you can control from your phone, voice assistants, or automations. You can turn lights on/off, lock doors, adjust air-conditioning, monitor cameras, and set routines—e.g. “goodnight” to dim lights and lock the door—without touching each device.",
  },
  {
    q: "Do your products work with HDB and condos in Singapore?",
    a: "Yes. Our products are designed for typical Singapore homes including HDB flats and condominiums. Installation options depend on your existing wiring and layout; we offer consultation and site visits to recommend the best setup. Some devices are battery-powered or plug-in and require minimal or no rewiring.",
  },
  {
    q: "Do I need to rewire my home?",
    a: "Not always. Many smart devices are wireless (Wi‑Fi, Zigbee, Z-Wave) or plug-in. Smart lights can often use existing switches with our compatible bulbs or switches. For more integrated setups (e.g. full lighting control or smart locks), we assess your home during consultation and will only recommend rewiring where necessary.",
  },
  {
    q: "What protocols or ecosystems do you support?",
    a: "We support common standards including Wi‑Fi, Zigbee, Z-Wave, and Matter where applicable. Our products and recommendations work with popular platforms such as Google Home, Amazon Alexa, and Apple HomeKit (where supported). We can help you choose a hub and devices that fit your preferred ecosystem.",
  },
  {
    q: "How do I get installation or support?",
    a: "We offer consultation, installation, and ongoing support. Use our Contact form or WhatsApp to book a consultation. We can visit your home to assess your needs and provide a quote. After installation, we provide guidance and support; extended support plans are available for peace of mind.",
  },
  {
    q: "Are my data and privacy secure?",
    a: "We take security seriously. Devices we recommend use encryption and secure connections where supported. We do not sell your personal data; we use it only to provide services and respond to enquiries, in line with our Privacy Policy and the PDPA. For smart cameras and cloud services, we choose options with clear privacy controls and local storage where possible.",
  },
  {
    q: "What warranty do you offer?",
    a: "Warranty depends on the product and brand; typically one to two years for hardware. We will specify warranty terms at the time of purchase. We also assist with warranty claims and troubleshooting during the warranty period.",
  },
  {
    q: "How can I pay? Do you offer instalments?",
    a: "We accept bank transfer and major payment methods as indicated at checkout or in your quote. Instalment or financing options may be available for larger projects—please ask during consultation or when requesting a quote.",
  },
  {
    q: "Do you do site visits or consultations?",
    a: "Yes. We offer in-person or remote consultations to understand your needs, budget, and home layout. Site visits help us recommend the right products and installation approach. Contact us to schedule a visit or a call.",
  },
  {
    q: "What if I move house?",
    a: "Most smart home devices can be uninstalled and reinstalled in your new home, though some (e.g. hardwired switches) may need an electrician. We can advise on what can be moved and what might need to stay. We do not offer moving or reinstallation as a standard service, but we can quote on a case-by-case basis.",
  },
];

export default function FaqPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-6 text-base text-[var(--muted)] sm:text-lg">
            Common questions about smart home products and services in Singapore. Can’t find your answer?{" "}
            <Link href="/contact" className="font-medium text-sky-600 hover:underline">
              Contact us
            </Link>.
          </p>

          <dl className="mt-10 space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-sky-200 bg-white shadow-sm transition-colors hover:border-sky-300"
              >
                <summary className="touch-target flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <svg
                    className="h-5 w-5 shrink-0 text-sky-500 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="border-t border-sky-100 px-5 py-4 text-[var(--muted)]">
                  <p className="leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </dl>

          <p className="mt-10 text-center text-sm text-[var(--muted)]">
            Still have questions?{" "}
            <Link href="/contact" className="font-medium text-sky-600 hover:underline">
              Get in touch
            </Link>{" "}
            or reach us on WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
}
