"use client";

import ProductImageMagnifier from "./ProductImageMagnifier";

type ProductDetailImageProps = {
  src: string;
  alt: string;
  sizes?: string;
};

export default function ProductDetailImage({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: ProductDetailImageProps) {
  return (
    <ProductImageMagnifier
      src={src}
      alt={alt}
      sizes={sizes}
      priority
      unoptimized
      containerClassName="relative aspect-square overflow-hidden rounded-2xl bg-sky-50"
    />
  );
}
