import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products.json";
import SocialShare from "@/components/share/SocialShare";
import ProductDetailImage from "@/components/products/ProductDetailImage";
import { SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} | Smart Home Singapore`,
    description: product.tagline,
    openGraph: {
      title: product.name,
      description: product.tagline,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const url = `${SITE_URL}/products/${product.slug}`;

  return (
    <div className="pt-20 sm:pt-24">
      <article className="section-padding">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductDetailImage
              src={product.image}
              alt={product.name}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                {product.category}
              </span>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-xl text-[var(--muted)]">{product.tagline}</p>
              <p className="mt-6 text-lg">
                <span className="font-medium">From ${product.price}</span>{" "}
                <span className="text-[var(--muted)]">{product.currency}</span>
              </p>
              <p className="mt-8 text-[var(--foreground)]">{product.description}</p>
              <ul className="mt-6 space-y-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-[var(--muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--foreground)]" />
                    {spec}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3.5 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700 sm:px-8 sm:py-4"
                >
                  Enquire now
                </Link>
                <a
                  href={`https://wa.me/6561234567?text=Hi%2C%20I'm%20interested%20in%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-sky-300 px-6 py-3.5 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50 sm:px-8 sm:py-4"
                >
                  WhatsApp
                </a>
              </div>
              <div className="mt-10 border-t border-sky-200 pt-8">
                <SocialShare
                  url={url}
                  title={product.name}
                  description={product.tagline}
                  image={product.image}
                />
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
