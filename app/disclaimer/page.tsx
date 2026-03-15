export const metadata = {
  title: "Disclaimer",
  description: "Disclaimer for Smart Home Singapore.",
};

export default function DisclaimerPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <article className="section-padding">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 md:px-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Disclaimer</h1>
          <p className="mt-4 text-sm text-[var(--muted)]">Last updated: {new Date().toLocaleDateString("en-SG")}</p>
          <div className="prose prose-neutral mt-10 space-y-6 text-[var(--foreground)]">
            <p>
              The information on this website is for general information purposes only. While we endeavour to keep it accurate and up to date, we make no representations or warranties of any kind about the completeness or suitability of the information.
            </p>
            <h2 className="text-xl font-semibold mt-8">Product and service information</h2>
            <p>
              Product descriptions, specifications, and pricing are subject to change. Actual products and services may vary. Any reliance you place on such information is strictly at your own risk.
            </p>
            <h2 className="text-xl font-semibold mt-8">External links</h2>
            <p>
              This site may contain links to other websites. We have no control over their content and are not responsible for their practices or policies.
            </p>
            <h2 className="text-xl font-semibold mt-8">No professional advice</h2>
            <p>
              Content on this site does not constitute professional advice. For specific advice regarding your smart home needs, please contact us or a qualified professional.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
