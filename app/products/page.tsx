"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import products from "@/data/products.json";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function ProductsPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Products
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-base text-[var(--muted)] sm:text-lg">
              Smart home devices designed for reliability and ease of use in Singapore.
            </p>
          </div>
          <motion.ul
            className="mt-10 grid gap-6 sm:mt-16 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {products.map((product) => (
              <motion.li key={product.id} variants={item}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition-all hover:shadow-[var(--shadow)] hover:border-sky-200"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sky-50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                      {product.category}
                    </span>
                    <h2 className="mt-2 text-xl font-semibold tracking-tight">
                      {product.name}
                    </h2>
                    <p className="mt-2 text-[var(--muted)]">{product.tagline}</p>
                    <p className="mt-4 text-sm font-medium">
                      From ${product.price} {product.currency}
                    </p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </div>
  );
}
