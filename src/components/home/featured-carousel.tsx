"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Product {
  name: string;
  image: string;
  href: string;
}
interface FeaturedCarouselProps {
  products: Product[];
}

// Repeat products many times so we always have slides on both sides
const REPEAT = 20;

export function FeaturedCarousel({ products }: FeaturedCarouselProps) {
  const n = products.length;
  const [perPage, setPerPage] = useState(3);

  // Infinite array: products repeated REPEAT times
  const allSlides = Array.from({ length: REPEAT }, () => products).flat();
  const total = allSlides.length; // n * REPEAT

  // Start in the middle of the array
  const midStart = Math.floor(REPEAT / 2) * n;
  const [current, setCurrent] = useState(midStart);
  const [animate, setAnimate] = useState(true);

  // Responsive perPage
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth < 1024) setPerPage(2);
      else setPerPage(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const next = useCallback(() => setCurrent((c) => c + 1), []);
  const prev = useCallback(() => setCurrent((c) => c - 1), []);

  // After each animated transition, silently teleport back toward center
  // if we're drifting too close to the edges
  const handleTransitionEnd = useCallback(() => {
    const lowerBound = Math.floor(REPEAT * 0.25) * n;
    const upperBound = Math.floor(REPEAT * 0.75) * n;
    if (current < lowerBound || current > upperBound) {
      // Teleport: jump by a multiple of n (same visual position, different index)
      const shift = Math.round((midStart - current) / n) * n;
      setAnimate(false);
      setCurrent((c) => c + shift);
    }
  }, [current, midStart, n]);

  // Re-enable animation after a teleport (needs 2 rAF cycles to flush)
  useEffect(() => {
    if (!animate) {
      let id1: number;
      let id2: number;
      id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setAnimate(true));
      });
      return () => {
        cancelAnimationFrame(id1);
        cancelAnimationFrame(id2);
      };
    }
  }, [animate]);

  // Auto-advance every 4 s
  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next]);

  const cardWidth = 100 / perPage;
  const translateX = -(current * cardWidth);

  // Which real product is the first one currently showing → active dot
  const activeDot = ((current % n) + n) % n;

  return (
    <div className="relative">
      {/* Viewport clips the infinite track */}
      <div className="overflow-hidden">
        <div
          className={animate ? "flex transition-transform duration-700 ease-in-out" : "flex"}
          style={{ transform: `translateX(${translateX}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {allSlides.map((prod, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-3"
              style={{ width: `${cardWidth}%` }}
            >
              <ProductCard prod={prod} />
            </div>
          ))}
        </div>
      </div>

      {/* Left arrow */}
      <button
        onClick={prev}
        aria-label="Produto anterior"
        className="absolute -left-5 top-1/3 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-[var(--color-nauber-primary)] hover:text-white hover:border-transparent transition-all shadow-xl border"
        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Right arrow */}
      <button
        onClick={next}
        aria-label="Próximo produto"
        className="absolute -right-5 top-1/3 -translate-y-1/2 z-10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-[var(--color-nauber-primary)] hover:text-white hover:border-transparent transition-all shadow-xl border"
        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots  */}
      <div className="flex justify-center gap-3 mt-8">
        {products.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              // Jump to same product in the nearest repetition
              const base = Math.floor(current / n) * n;
              setCurrent(base + i);
            }}
            aria-label={`Produto ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === activeDot
                ? "w-10 bg-[var(--color-nauber-primary)]"
                : "w-2.5 opacity-30 bg-current hover:opacity-60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ prod }: { prod: Product }) {
  return (
    <Link href={prod.href} className="group block h-full">
      <div
        className="h-full rounded-xl md:rounded-[28px] p-5 md:p-6 pb-8 shadow-xl shadow-black/20 hover:shadow-2xl hover:shadow-[var(--color-nauber-primary)]/20 transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-2 border"
        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
      >
        {/* Image */}
        <div
          className="aspect-square rounded-xl mb-5 relative overflow-hidden border transition-colors"
          style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={prod.image}
            alt={prod.name}
            className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute bottom-4 right-4 w-10 h-10 bg-[var(--color-nauber-primary)] rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base font-black uppercase tracking-tighter leading-snug group-hover:text-[var(--color-nauber-primary)] transition-colors" style={{ color: "var(--foreground)" }}>
          {prod.name}
        </h3>

        <div className="mt-4 pt-4 border-t flex items-center" style={{ borderColor: "var(--card-border)" }}>
          <span className="font-bold uppercase text-xs tracking-widest inline-flex items-center gap-2 group-hover:text-[var(--color-nauber-primary)] transition-colors" style={{ color: "var(--muted)" }}>
            VER PRODUTO <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}
