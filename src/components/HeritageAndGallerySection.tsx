"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND_INFO, EDITORIAL_GALLERY } from "@/data/brandData";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const BENTO_LAYOUT: Record<
  string,
  { spanClass: string; heightClass: string; objectPos: string; sizes: string }
> = {
  manifiesto: {
    spanClass: "sm:col-span-2 lg:col-span-7",
    heightClass: "aspect-[4/4.3] lg:aspect-auto lg:h-[540px]",
    objectPos: "object-[50%_15%]",
    sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 56vw",
  },
  "editorial-cesped": {
    spanClass: "sm:col-span-1 lg:col-span-5",
    heightClass: "aspect-[4/5] lg:aspect-auto lg:h-[540px]",
    objectPos: "object-[50%_12%]",
    sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 40vw",
  },
  "editorial-naturaleza": {
    spanClass: "sm:col-span-1 lg:col-span-6",
    heightClass: "aspect-[4/5] lg:aspect-auto lg:h-[540px]",
    objectPos: "object-top",
    sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 48vw",
  },
  "editorial-bolsa": {
    spanClass: "sm:col-span-2 lg:col-span-6",
    heightClass: "aspect-[4/4.8] lg:aspect-auto lg:h-[540px]",
    objectPos: "object-[50%_15%]",
    sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 48vw",
  },
};

export function HeritageAndGallerySection() {
  return (
    <section
      id="historia"
      aria-label="Nuestra Historia y Galería Editorial"
      className="scroll-mt-20 bg-ink bg-ink-grain text-cream py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Subtle Ambient Warmth Behind Centered Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,184,75,0.45) 0%, rgba(184,59,36,0.18) 55%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Brand Heritage Header with Seamless Official Logo */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center"
        >
          {/* Seamless integration: exact #1C1E21 logo background on #1C1E21 section */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56">
            <Image
              src={BRAND_INFO.logoUrl}
              alt="Logo oficial DELICIA E COCO Cosmética Natural — Sé Tú Mismo Efesios 5:29"
              fill
              quality={90}
              sizes="(max-width: 640px) 176px, 224px"
              className="object-contain"
            />
          </div>

          <span className="mt-4 text-[11px] uppercase tracking-[0.26em] font-semibold text-amber">
            Herencia Afro-Botánica Panameña • {BRAND_INFO.slogan}
          </span>

          <blockquote className="mt-4 font-serif italic text-2xl sm:text-4xl font-normal text-cream leading-snug">
            «{BRAND_INFO.biblicalQuote}»
          </blockquote>

          <p className="mt-2.5 text-xs uppercase tracking-[0.22em] font-bold text-amber/90">
            — {BRAND_INFO.biblicalVerse}
          </p>

          <p className="mt-6 text-sm sm:text-base text-cream/80 leading-relaxed max-w-2xl">
            {BRAND_INFO.storyDescription}
          </p>
        </motion.div>

        {/* Three Subtle Brand Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 border-y border-cream/10 py-8">
          {BRAND_INFO.pillars.map((pillar) => (
            <div key={pillar.title} className="text-center md:text-left px-2">
              <h3 className="font-serif text-xl font-semibold text-amber">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-cream/75 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Asymmetric Editorial Bento Grid (4 Real Cropped Photos — Clean Faces) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-amber">
                Editorial Real • Sin Filtros ni IA
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-cream">
                Identidad, raíces y naturaleza viva
              </h2>
            </div>
            <p className="text-xs text-cream/65">
              Fotografía real de nuestra comunidad y presentación artesanal en
              Panamá.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {EDITORIAL_GALLERY.map((item, idx) => {
              const cfg = BENTO_LAYOUT[item.id] ?? {
                spanClass: "sm:col-span-1 lg:col-span-6",
                heightClass: "aspect-[4/5]",
                objectPos: "object-top",
                sizes: "(max-width: 1024px) 100vw, 50vw",
              };

              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className={`${cfg.spanClass} group flex flex-col`}
                >
                  <div
                    className={`relative w-full ${cfg.heightClass} rounded-[26px] overflow-hidden bg-ink-soft border border-cream/10`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={90}
                      sizes={cfg.sizes}
                      className={`object-cover ${cfg.objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />
                  </div>
                  <figcaption className="mt-3 px-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-amber">
                      {item.eyebrow}
                    </span>
                    <span className="text-xs text-cream/75">
                      {item.caption}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
