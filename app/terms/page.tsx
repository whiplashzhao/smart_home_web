export const metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Smart Home Singapore.",
};

export default function TermsPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <article className="section-padding">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Terms of Use</h1>
          <p className="mt-4 text-sm text-[var(--muted)]">Last updated: {new Date().toLocaleDateString("en-SG")}</p>
          <div className="prose prose-neutral mt-10 space-y-6 text-[var(--foreground)]">
            <p>
              By using this website, you agree to these terms. If you do not agree, please do not use the site.
            </p>
            <h2 className="text-xl font-semibold mt-8">Use of the website</h2>
            <p>
              You may use this website for lawful purposes only. You must not use it to transmit harmful, offensive, or illegal content or to attempt to gain unauthorised access to our systems or data.
            </p>
            <h2 className="text-xl font-semibold mt-8">Content and accuracy</h2>
            <p>
              Product and service information is for general reference. We strive for accuracy but do not guarantee that all content is complete or current. See our Disclaimer for more information.
            </p>
            <h2 className="text-xl font-semibold mt-8">Intellectual property</h2>
            <p>
              The design, text, images, and other content on this site are owned by Smart Home Singapore or our licensors and are protected by copyright. You may not copy or use them without our permission.
            </p>
            <h2 className="text-xl font-semibold mt-8">Limitation of liability</h2>
            <p>
              To the extent permitted by law, we are not liable for any indirect, incidental, or consequential loss arising from your use of this website.
            </p>
            <h2 className="text-xl font-semibold mt-8">Contact</h2>
            <p>
              For questions about these terms, please use the Contact page.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
