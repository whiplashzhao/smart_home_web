"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import products from "@/data/products.json";
import { CONTACT } from "@/lib/constants";

const IconWhatsApp = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.77.46 3.43 1.27 4.87L2 22l5.23-1.25A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.07-1.09l-.29-.17-3 .72.72-2.93-.18-.3A7.96 7.96 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
  </svg>
);
const IconWeChat = () => (
  <svg className="h-5 w-5" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
    <path d="M11.176 14.429c-2.665 0-4.826-1.8-4.826-4.018 0-2.22 2.159-4.02 4.824-4.02S16 8.191 16 10.411c0 1.21-.65 2.301-1.666 3.036a.32.32 0 0 0-.12.366l.218.81a.6.6 0 0 1 .029.117.166.166 0 0 1-.162.162.2.2 0 0 1-.092-.03l-1.057-.61a.5.5 0 0 0-.256-.074.5.5 0 0 0-.142.021 5.7 5.7 0 0 1-1.576.22M9.064 9.542a.647.647 0 1 0 .557-1 .645.645 0 0 0-.646.647.6.6 0 0 0 .09.353Zm3.232.001a.646.646 0 1 0 .546-1 .645.645 0 0 0-.644.644.63.63 0 0 0 .098.356" />
    <path d="M0 6.826c0 1.455.781 2.765 2.001 3.656a.385.385 0 0 1 .143.439l-.161.6-.1.373a.5.5 0 0 0-.032.14.19.19 0 0 0 .193.193q.06 0 .111-.029l1.268-.733a.6.6 0 0 1 .308-.088q.088 0 .171.025a6.8 6.8 0 0 0 1.625.26 4.5 4.5 0 0 1-.177-1.251c0-2.936 2.785-5.02 5.824-5.02l.15.002C10.587 3.429 8.392 2 5.796 2 2.596 2 0 4.16 0 6.826m4.632-1.555a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0m3.875 0a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0" />
  </svg>
);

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

export default function Home() {
  const featured = products.slice(0, 3);
  const [wechatCopied, setWechatCopied] = useState(false);
  const copyWechatContact = useCallback(() => {
    void navigator.clipboard.writeText(CONTACT.phone).then(() => {
      setWechatCopied(true);
      setTimeout(() => setWechatCopied(false), 2000);
    });
  }, []);

  return (
    <>
      {/* Hero - 移动端安全区域 + 渐变浅蓝遮罩 */}
      <section
        className="relative flex min-h-[50svh] flex-col items-center justify-center overflow-hidden px-4 pt-14 text-center sm:min-h-[57dvh] sm:px-6 sm:pt-16 md:min-h-[60vh] md:px-8"
        style={{ paddingTop: "max(3.5rem, env(safe-area-inset-top))" }}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.jpg"
            alt="Smart home devices"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div
            className="absolute left-0 right-0 bottom-0 bg-gradient-to-b from-sky-400/25 via-sky-500/20 to-sky-600/35 md:from-sky-400/20 md:via-sky-500/15 md:to-sky-600/30"
            style={{ top: "max(3.5rem, env(safe-area-inset-top))" }}
          />
        </div>
        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl">
            Smart home solutions for Singapore
          </h1>
          <p className="mt-4 text-base text-white/95 drop-shadow-md sm:mt-6 sm:text-lg md:text-xl">
            Secure, comfortable, connected. Products and services tailored for your home.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4">
            <Link
              href="/products"
              className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-medium text-sky-600 shadow-lg transition-all hover:bg-sky-50 hover:shadow-xl sm:px-8 sm:py-4"
            >
              View Products
            </Link>
            <Link
              href="/contact"
              className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-white/90 bg-white/10 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:px-8 sm:py-4"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Products preview */}
      <section className="section-padding bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
              Reliable smart home devices for Singapore homes
            </p>
          </motion.div>
          <motion.ul
            className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {featured.map((product) => (
              <motion.li key={product.id} variants={item}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-[var(--border)] bg-white/90 shadow-sm transition-all hover:shadow-[var(--shadow)] hover:border-sky-200"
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
                    <h3 className="text-xl font-semibold tracking-tight">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-[var(--muted)]">{product.tagline}</p>
                    <p className="mt-3 text-sm font-medium text-[var(--foreground)]">
                      From ${product.price} {product.currency}
                    </p>
                  </div>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/products"
              className="inline-block rounded-full border-2 border-sky-300 px-6 py-3 text-sm font-medium text-sky-700 transition-all hover:bg-sky-50 hover:border-sky-400"
            >
              View all products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services overview */}
      <section className="section-padding bg-gradient-to-b from-sky-50/80 to-white/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Our Services
            </h2>
            <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">
              From consultation to installation and support
            </p>
          </motion.div>
          <motion.div
            className="mt-12 grid gap-8 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              {
                title: "Consultation",
                desc: "We assess your space and recommend the right products and setup for your needs.",
              },
              {
                title: "Installation",
                desc: "Professional installation and configuration so everything works from day one.",
              },
              {
                title: "Support",
                desc: "Ongoing support and troubleshooting to keep your smart home running smoothly.",
              },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                variants={item}
                className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <h3 className="text-xl font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 text-[var(--muted)]">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/services"
              className="inline-block rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700 hover:shadow-lg"
            >
              Learn more
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-b from-white to-sky-50/50">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-[var(--muted)]">
            Get in touch for a consultation or product enquiry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={"https://wa.me/" + CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-sky-300 px-8 py-4 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50"
            >
              <IconWhatsApp />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={copyWechatContact}
              className="touch-target inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-sky-300 px-8 py-4 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50"
            >
              <IconWeChat />
              {wechatCopied ? "Copied" : "WeChat"}
            </button>
            <Link
              href="/contact"
              className="touch-target inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-sky-600 px-8 py-4 text-sm font-medium text-white shadow-md transition-all hover:from-sky-600 hover:to-sky-700 hover:shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
