"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";

const LENS_SIZE = 240;
const ZOOM_LEVEL = 2.2;
const DESKTOP_BREAKPOINT = 768;

type ProductImageMagnifierProps = {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

export default function ProductImageMagnifier({
  src,
  alt,
  fill = true,
  className = "",
  containerClassName = "relative aspect-[4/3] overflow-hidden bg-[#f5f5f7]",
  sizes,
  priority,
  unoptimized,
}: ProductImageMagnifierProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({});
  const isDesktop = useIsDesktop();
  const showLens = isDesktop && hovered;

  const handleMouseEnter = useCallback(() => setHovered(true), []);
  const handleMouseLeave = useCallback(() => setHovered(false), []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const half = LENS_SIZE / 2;
      const left = Math.max(half, Math.min(rect.width - half, x));
      const top = Math.max(half, Math.min(rect.height - half, y));
      const percentX = left / rect.width;
      const percentY = top / rect.height;
      const bgW = rect.width * ZOOM_LEVEL;
      const bgH = rect.height * ZOOM_LEVEL;
      const bgPosX = -(percentX * bgW - half);
      const bgPosY = -(percentY * bgH - half);
      setLensStyle({
        left: left - half,
        top: top - half,
        backgroundImage: `url(${src})`,
        backgroundSize: `${bgW}px ${bgH}px`,
        backgroundPosition: `${bgPosX}px ${bgPosY}px`,
      });
    },
    [src]
  );

  return (
    <div
      ref={containerRef}
      className={containerClassName}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        className={`object-cover ${className}`}
        sizes={sizes}
        priority={priority}
        unoptimized={unoptimized}
        draggable={false}
      />
      {showLens && (
        <div
          className="pointer-events-none absolute rounded-full border-2 border-white/80 shadow-lg"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            ...lensStyle,
          }}
          aria-hidden
        />
      )}
    </div>
  );
}
