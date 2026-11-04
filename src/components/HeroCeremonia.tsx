"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Star,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Droplets,
  Leaf,
} from "lucide-react";
import {
  BRAND_INFO,
  CLEAN_STANDARDS_MARQUEE,
  storeProducts,
} from "@/data/catalogLines";
import { StoreProduct } from "@/types/catalog";

interface HeroCeremoniaProps {
  onAddProduct: (product: StoreProduct) => void;
  onOpenStoryModal: () => void;
}

export function HeroCeremonia({
  onAddProduct,
  onOpenStoryModal,
}: HeroCeremoniaProps) {
  const heroFeaturedProduct = storeProducts[0]; // Kit Ritual Coco Virgen 500ML

  return (
    <section
      id="inicio"
      aria-label="Portada Editorial Delicia E Coco"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5ECE1] via-[#FBF7F2] to-[#FBF7F2]"
    >
      {/* Subtle Sunlit Warm Halo in Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,184,75,0.35) 0%, rgba(184,59,36,0.12) 50%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT EDITORIAL COLUMN (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Official Restored Client Logo Pill Badge */}
            <motion.button
              type="button"
              onClick={onOpenStoryModal}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="group inline-flex items-center gap-3 rounded-full bg-[#1B1C20] text-[#FBF7F2] p-1.5 pr-4 border border-[#C98A22]/50 shadow-md hover:shadow-lg transition-all cursor-pointer mb-5"
            >
              <img
                src={BRAND_INFO.logoHdUrl}
                alt="Logo Oficial Delicia E Coco"
                width={40}
                height={40}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-[#F2B84B]/60"
              />
              <div className="text-left">
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F2B84B] font-bold">
                  {BRAND_INFO.subBrand}
                </span>
                <span className="block text-xs text-[#FBF7F2]/90 font-serif italic">
                  «{BRAND_INFO.slogan} • {BRAND_INFO.biblicalVerse}» — Ver Sello
                  Oficial
                </span>
              </div>
            </motion.button>

            {/* Ceremonia-Style High-Contrast Serif Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#1E140E] font-semibold leading-[1.05] tracking-tight"
            >
              Celebra la Naturaleza de tu Cabello con{" "}
              <span className="italic font-normal text-[#B83B24]">
                Botánica Pura
              </span>{" "}
              del Trópico.
            </motion.h1>

            {/* Editorial Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 sm:mt-5 text-base sm:text-lg text-[#5A4232] leading-relaxed max-w-2xl"
            >
              Tratamos tu cabello con la misma pureza con la que cuidas tu piel.
              Rituales capilares en{" "}
              <strong className="text-[#1E140E] font-semibold">4 pasos</strong>{" "}
              elaborados con aceites prensados en frío de{" "}
              <strong className="text-[#1E140E] font-semibold">
                Coco Virgen, Almendra Dulce, Romero Botánico y Argán Dorado
              </strong>
              . 100% libres de sal, sulfatos y siliconas pesadas.
            </motion.p>

            {/* Dual Primary Call-To-Actions (Ceremonia Pattern) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <a
                href="#coleccion"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] font-sans font-bold text-sm sm:text-base px-7 py-4 shadow-[0_14px_30px_-8px_rgba(30,20,14,0.45)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Comprar Más Vendidos</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#test-capilar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3EAE0] hover:bg-[#E5D5C3] text-[#1E140E] border border-[#D4BEA7] font-sans font-bold text-sm sm:text-base px-6 py-4 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#B83B24]" />
                <span>Descubre tu Ritual (Test 30s)</span>
              </a>
            </motion.div>

            {/* Social Proof & Trust Pillars Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 pt-6 border-t border-[#E5D5C3] w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#5A4232]"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex text-[#C98A22]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-[#1E140E]">
                  4.9 ★ (+2,400 reseñas)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-[#B83B24] shrink-0" />
                <span>Prensado en Frío 100% Puro</span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1E6B38] shrink-0" />
                <span>Sin Sal, Sulfatos ni Parabenos</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT EDITORIAL ARCH SHOWCASE (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Ceremonia Signature Architectural Arch Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-t-[160px] rounded-b-3xl overflow-hidden border-4 border-white shadow-[0_28px_60px_-15px_rgba(30,20,14,0.28)] bg-[#E5D5C3] aspect-[4/4.6]">
              {/* Modern Web Guidance (`optimize-image-priority`): Elevate LCP candidate with fetchpriority="high" */}
              <img
                src={BRAND_INFO.heroEditorialImage}
                alt="Editorial Delicia E Coco — Cosmética Capilar Natural"
                fetchPriority="high"
                width={800}
                height={920}
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle Warm Gradient Overlay at Bottom for Floating Card Readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E140E]/65 via-transparent to-transparent"
              />

              {/* Top-Right Official Restored HD Logo Medallion */}
              <button
                type="button"
                onClick={onOpenStoryModal}
                title="Ver Logo Oficial en Alta Resolución"
                className="absolute top-4 right-4 z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#1B1C20] p-1 border-2 border-[#F2B84B]/80 shadow-2xl transition-transform duration-300 hover:scale-105 cursor-pointer"
              >
                <img
                  src={BRAND_INFO.logoHdUrl}
                  alt="Sello Oficial Delicia E Coco — Sé Tú Mismo Ef. 5:29"
                  className="w-full h-full rounded-full object-contain"
                />
              </button>

              {/* Floating Quick-Shop Bestseller Card inside Hero */}
              <div className="absolute bottom-3.5 inset-x-3.5 z-20 rounded-2xl bg-[#FBF7F2]/95 backdrop-blur-md p-3 sm:p-3.5 border border-[#E5D5C3] shadow-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={heroFeaturedProduct.image}
                    alt={heroFeaturedProduct.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-[#D4BEA7] shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-[#B83B24]">
                      <Leaf className="w-3 h-3" /> Favorito #1 en Ventas
                    </span>
                    <p className="font-serif font-bold text-sm sm:text-base text-[#1E140E] truncate">
                      {heroFeaturedProduct.name}
                    </p>
                    <p className="text-[11px] text-[#5A4232] truncate">
                      Shampoo + Acond. + Mascarilla 600g + Tónico
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddProduct(heroFeaturedProduct)}
                  className="shrink-0 rounded-full bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer shadow"
                >
                  + Añadir ${heroFeaturedProduct.price}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ceremonia-Style Clean Standards Infinite Marquee */}
      <div className="bg-[#1E140E] text-[#FBF7F2] py-3 border-y border-[#3A261B] overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...CLEAN_STANDARDS_MARQUEE, ...CLEAN_STANDARDS_MARQUEE].map(
            (item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-4 mx-6 text-xs sm:text-sm tracking-[0.16em] uppercase font-medium"
              >
                <span className="text-[#F2B84B]">✦</span>
                <span>{item}</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
