"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Droplets,
  FileText,
  Flame,
  Flower2,
  Leaf,
  ShieldCheck,
  Sprout,
  Sun,
  X,
} from "lucide-react";
import {
  BOTANICAL_INGREDIENTS,
  BRAND_INFO,
  CORE_BENEFITS,
} from "@/data/brandData";
import { BenefitIconKey, IngredientIconKey } from "@/types/brand";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function renderBenefitIcon(icon: BenefitIconKey) {
  const cls = "w-5 h-5 text-terracotta";
  switch (icon) {
    case "sprout":
      return <Sprout className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "sun":
      return <Sun className={cls} />;
    case "droplets":
      return <Droplets className={cls} />;
  }
}

function renderIngredientIcon(icon: IngredientIconKey, active: boolean) {
  const cls = active ? "w-4 h-4 text-amber" : "w-4 h-4 text-terracotta";
  switch (icon) {
    case "leaf":
      return <Leaf className={cls} />;
    case "flame":
      return <Flame className={cls} />;
    case "flower":
      return <Flower2 className={cls} />;
    case "sprout":
      return <Sprout className={cls} />;
    case "droplets":
      return <Droplets className={cls} />;
    case "sun":
      return <Sun className={cls} />;
  }
}

export function BenefitsAndFormulaSection() {
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>(
    BOTANICAL_INGREDIENTS[0].id
  );
  const sheetDialogRef = useRef<HTMLDialogElement | null>(null);
  const dialogTitleId = useId();

  const activeIngredient =
    BOTANICAL_INGREDIENTS.find((item) => item.id === selectedIngredientId) ??
    BOTANICAL_INGREDIENTS[0];

  // Fallback light-dismiss for browsers without native closedby="any"
  useEffect(() => {
    const dialog = sheetDialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dialog.close();
        }
      };

      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  return (
    <section
      aria-label="Beneficios y Fórmula Botánica"
      className="bg-cream py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        {/* BLOCK A: 4 REAL BENEFITS */}
        <div id="beneficios" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-terracotta">
                Resultados Visibles y Constantes
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.08]">
                Cuatro beneficios reales en{" "}
                <span className="italic font-normal text-terracotta">
                  una sola fórmula
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-espresso-muted leading-relaxed">
                Cada aplicación actúa directamente sobre el cuero cabelludo para
                nutrir el folículo sin residuos pesados ni químicos agresivos.
              </p>
            </div>

            <button
              type="button"
              onClick={() => sheetDialogRef.current?.showModal()}
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream-warm/80 hover:bg-ink hover:text-cream text-espresso px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Ver ficha botánica oficial</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {CORE_BENEFITS.map((benefit, index) => (
              <motion.article
                key={benefit.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: EASE_EDITORIAL,
                }}
                className="group rounded-3xl bg-white/80 border border-espresso/10 hover:border-terracotta/35 p-6 sm:p-8 shadow-[0_10px_30px_-16px_rgba(36,25,20,0.08)] transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-3xl sm:text-4xl font-light text-terracotta/85 leading-none">
                    {benefit.number}
                  </span>
                  <span className="w-10 h-10 rounded-2xl bg-cream-warm border border-espresso/10 flex items-center justify-center">
                    {renderBenefitIcon(benefit.icon)}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-[26px] font-semibold text-espresso leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm text-espresso-muted leading-relaxed">
                  {benefit.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* BLOCK B: ALCHEMY OF 6 REAL INGREDIENTS */}
        <div
          id="formula"
          className="scroll-mt-24 rounded-[32px] bg-cream-warm/75 border border-espresso/10 p-6 sm:p-10 lg:p-12"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-botanical">
              Transparencia Total en Etiqueta
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.08]">
              Alquimia de{" "}
              <span className="italic font-normal text-terracotta">
                6 ingredientes reales
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-espresso-muted">
              Explora cada activo botánico presente en nuestro Tónico Capilar y
              descubre cómo trabaja en tu cuero cabelludo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* 6 Interactive Selector Pills/Cards */}
            <div
              role="tablist"
              aria-label="Ingredientes botánicos del tónico"
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {BOTANICAL_INGREDIENTS.map((ingredient) => {
                const isActive = ingredient.id === activeIngredient.id;
                return (
                  <button
                    key={ingredient.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedIngredientId(ingredient.id)}
                    className={`text-left rounded-2xl p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 ${
                      isActive
                        ? "bg-ink text-cream border-ink shadow-lg"
                        : "bg-cream text-espresso border-espresso/15 hover:border-terracotta/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          isActive ? "bg-ink-soft" : "bg-cream-warm"
                        }`}
                      >
                        {renderIngredientIcon(ingredient.icon, isActive)}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.16em] font-bold ${
                          isActive ? "text-amber" : "text-espresso-light"
                        }`}
                      >
                        {ingredient.accentTag}
                      </span>
                    </div>

                    <div>
                      <p className="font-serif text-lg font-semibold leading-snug">
                        {ingredient.name}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isActive ? "text-cream/75" : "text-espresso-muted"
                        }`}
                      >
                        {ingredient.shortRole}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Editorial Detail Panel */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-3xl bg-white border border-espresso/10 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIngredient.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-botanical-light text-botanical px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] font-bold">
                      {activeIngredient.accentTag} • {activeIngredient.shortRole}
                    </span>

                    <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-espresso leading-tight">
                      {activeIngredient.name}
                    </h3>

                    <p className="mt-4 text-base sm:text-lg text-espresso-muted leading-relaxed">
                      {activeIngredient.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 pt-5 border-t border-espresso/10 flex flex-wrap items-center justify-between gap-3 text-xs text-espresso-muted">
                  <span className="font-semibold text-espresso">
                    {BRAND_INFO.usageNotice}
                  </span>
                  <span className="text-espresso-light">
                    Presentación 500ml · @delicia_ecoco
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Native Modal Dialog for Official Botanical Benefits Sheet */}
      <dialog
        ref={sheetDialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94vw] max-w-4xl rounded-3xl bg-cream text-espresso border border-espresso/15 p-0 shadow-2xl open:block"
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-espresso/10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-terracotta">
                DELICIA E COCO • Documento Oficial
              </p>
              <h3
                id={dialogTitleId}
                className="font-serif text-xl sm:text-2xl font-semibold text-espresso"
              >
                Ficha Botánica del Tónico Capilar Fortalecedor Natural
              </h3>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Cerrar ficha botánica oficial"
                className="w-9 h-9 rounded-full bg-cream-warm hover:bg-ink hover:text-cream text-espresso flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="mt-4 relative w-full overflow-hidden rounded-2xl bg-cream-warm border border-espresso/10">
            <Image
              src={BRAND_INFO.benefitsSheetImage}
              alt="Ficha oficial de beneficios y fórmula 100% natural del Tónico Capilar Fortalecedor DELICIA E COCO"
              width={1800}
              height={982}
              quality={90}
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 896px"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </dialog>
    </section>
  );
}
