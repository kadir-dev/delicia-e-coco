"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Heart,
  Leaf,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  BOTANICAL_INGREDIENTS,
  BRAND_INFO,
  PRODUCT_OFFERS,
} from "@/data/brandData";
import { ProductOffer } from "@/types/brand";

interface HeroSectionProps {
  heroProductQty: number;
  onOrderPrimary: (offer: ProductOffer) => void;
  onQuickAdd: (offer: ProductOffer) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const MARQUEE_ITEMS = [
  ...BOTANICAL_INGREDIENTS.map((item) => item.name),
  "SÉ TÚ MISMO • EF. 5:29",
];

export function HeroSection({
  heroProductQty,
  onOrderPrimary,
  onQuickAdd,
}: HeroSectionProps) {
  const flagshipOffer = PRODUCT_OFFERS[0];

  return (
    <section
      id="inicio"
      aria-label="Portada DELICIA E COCO"
      className="relative overflow-hidden bg-cream"
    >
      {/* Subtle Warm Radial Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,184,75,0.28) 0%, rgba(184,59,36,0.09) 52%, transparent 74%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-cream-warm/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-terracotta-dark"
            >
              <Leaf className="w-3.5 h-3.5 text-botanical" />
              Fórmula Botánica Artesanal • Solo Uso Externo
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-5 font-serif text-[42px] sm:text-6xl lg:text-[64px] font-medium text-espresso leading-[1.02] tracking-tight"
            >
              Despierta la{" "}
              <span className="italic font-normal text-terracotta">
                fuerza natural
              </span>{" "}
              de tu cabello desde la raíz.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
              className="mt-5 text-base sm:text-[17px] text-espresso-muted leading-relaxed max-w-xl"
            >
              Tónico capilar fortalecedor de{" "}
              <strong className="font-semibold text-espresso">500ml</strong>{" "}
              elaborado con{" "}
              <strong className="font-semibold text-espresso">
                hoja de guayaba rosada, canela en rama, clavito de olor, aceite
                de romero, semilla de pomelo y naranja
              </strong>
              . Sin enjuague y pensado para fortalecer cada hebra día a día.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={() => onOrderPrimary(flagshipOffer)}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-white font-semibold text-sm sm:text-[15px] px-7 py-4 shadow-[0_14px_30px_-10px_rgba(184,59,36,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Pedir Tónico 500ml — ${flagshipOffer.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#formula"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream-warm/70 hover:bg-cream-deep/80 text-espresso font-semibold text-sm sm:text-[15px] px-6 py-4 transition-colors"
              >
                <span>Conocer la fórmula</span>
              </a>
            </motion.div>

            {/* Single-line Trust Micro-indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 pt-6 border-t border-espresso/10 w-full flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-espresso-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-botanical" />
                100% Natural
              </span>
              <span aria-hidden="true" className="text-espresso/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
                Sin Sal ni Químicos
              </span>
              <span aria-hidden="true" className="text-espresso/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-terracotta" />
                Apto para Rizos y Niños
              </span>
            </motion.div>
          </div>

          {/* Right Column (6 cols): Architectural Soft Arch Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[440px] lg:max-w-[500px]">
              {/* Discreet Top-Right Official Medallion (outside overflow-hidden so never clipped) */}
              <div className="absolute top-3 right-2 sm:top-4 sm:right-3 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-ink border-2 border-amber/65 overflow-hidden shadow-xl p-1">
                <div className="relative w-full h-full">
                  <Image
                    src={BRAND_INFO.logoUrl}
                    alt={`Sello oficial ${BRAND_INFO.name}`}
                    fill
                    quality={90}
                    sizes="(max-width: 640px) 64px, 80px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="relative aspect-[4/4.85] rounded-t-[180px] rounded-b-[28px] overflow-hidden shadow-2xl border border-espresso/10 bg-cream-warm">
                <Image
                  src={BRAND_INFO.heroImage}
                  alt="Tónico Capilar Fortalecedor Natural DELICIA E COCO 500ml con ingredientes botánicos"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 500px"
                  className="object-cover object-center"
                />

                {/* Subtle Bottom Gradient for Card Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent"
                />

                {/* Warm Glassmorphism Quick-Add Card (Bottom-Left) — valid Tailwind /95 opacity */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[300px] z-20 rounded-2xl bg-cream/95 backdrop-blur-md border border-espresso/15 px-4 py-3.5 shadow-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-terracotta">
                      Presentación Original
                    </p>
                    <p className="font-serif text-lg font-semibold text-espresso leading-tight mt-0.5">
                      Tónico Capilar 500ml
                    </p>
                    <p className="text-[11px] text-espresso-muted">
                      6 activos botánicos • Sin enjuague
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(flagshipOffer)}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-ink hover:bg-terracotta text-cream px-3.5 sm:px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer shadow-sm"
                  >
                    {heroProductQty > 0 ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-amber" />
                        <span>+1 (${flagshipOffer.price})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 text-amber" />
                        <span>Añadir ${flagshipOffer.price}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sober Infinite Botanical Marquee */}
      <div className="bg-ink text-cream/90 py-3.5 border-y border-cream/10 overflow-hidden">
        <div className="marquee-track animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-5 mx-5 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap"
            >
              <span aria-hidden="true" className="text-amber text-xs">
                •
              </span>
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
