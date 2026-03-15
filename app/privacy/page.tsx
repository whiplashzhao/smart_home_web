export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Smart Home Singapore.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <article className="section-padding">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-[var(--muted)]">Last updated: {new Date().toLocaleDateString("en-SG")}</p>
          <div className="prose prose-neutral mt-10 space-y-6 text-[var(--foreground)]">
            <p>
              Smart Home Singapore (“we”) collects and uses your personal data in line with the Singapore Personal Data Protection Act (PDPA). This policy explains what we collect, why, and your rights.
            </p>
            <h2 className="text-xl font-semibold mt-8">What we collect</h2>
            <p>
              When you contact us (e.g. via the contact form), we may collect your name, email address, phone number, and message content. We may also collect technical data such as IP address and browser type.
            </p>
            <h2 className="text-xl font-semibold mt-8">How we use it</h2>
            <p>
              We use your data to respond to your enquiries, provide services, and improve our website. We do not use your contact details for marketing unless you have given separate consent.
            </p>
            <h2 className="text-xl font-semibold mt-8">Retention</h2>
            <p>
              We retain your data only as long as needed for the purposes above or as required by law. You may request access, correction, or deletion by contacting us.
            </p>
            <h2 className="text-xl font-semibold mt-8">Cookies and analytics</h2>
            <p>
              We may use cookies and similar technologies for analytics. For example, we use Google Analytics to understand how visitors find and use our website—such as traffic sources, how long people stay, and which links they click. The data we use is aggregated and anonymised; we do not use it to identify you personally. You can control or disable cookies through your browser settings. Where we use non-essential cookies, we will seek your consent where required by law, and you may withdraw consent at any time (for example via your browser or any cookie preference page we provide).
            </p>
            <h2 className="text-xl font-semibold mt-8">Contact</h2>
            <p>
              For data protection enquiries or to exercise your rights, contact us at the email or address on our Contact page.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
