"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import {
  BRAND_INFO,
  HAIR_PROFILES,
  PRODUCT_OFFERS,
} from "@/data/brandData";
import { OfferBadgeTone, ProductOffer } from "@/types/brand";

interface OffersAndRoutineSectionProps {
  getItemQuantity: (itemId: string) => number;
  onAddItem: (offer: ProductOffer) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const BADGE_CLASSES: Record<OfferBadgeTone, string> = {
  terracotta: "bg-terracotta text-white",
  amber: "bg-amber text-ink",
  botanical: "bg-botanical text-white",
};

function getOfferObjectPosition(offerId: ProductOffer["id"]): string {
  switch (offerId) {
    case "edicion-regalo":
    case "duo-familiar":
      return "object-top";
    default:
      return "object-center";
  }
}

export function OffersAndRoutineSection({
  getItemQuantity,
  onAddItem,
  onUpdateQuantity,
}: OffersAndRoutineSectionProps) {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    HAIR_PROFILES[0].id
  );

  const activeProfile =
    HAIR_PROFILES.find((p) => p.id === selectedProfileId) ?? HAIR_PROFILES[0];

  const suggestedOffer =
    PRODUCT_OFFERS.find((o) => o.id === activeProfile.recommendedOfferId) ??
    PRODUCT_OFFERS[0];

  return (
    <section
      id="presentaciones"
      aria-label="Presentaciones y Recomendación Personalizada"
      className="scroll-mt-24 bg-cream-warm/55 border-y border-espresso/10 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-terracotta">
            Tienda Oficial • Precios en USD
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-espresso leading-[1.08]">
            Elige tu presentación{" "}
            <span className="italic font-normal text-terracotta">
              DELICIA E COCO
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-espresso-muted leading-relaxed">
            Misma fórmula artesanal de 6 ingredientes botánicos en 3 formatos
            pensados para empezar, regalar o compartir en familia.
          </p>
        </div>

        {/* 1-Click Interactive Hair Need Mini-Selector */}
        <div className="mt-8 rounded-3xl bg-cream border border-espresso/10 p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-bold text-terracotta">
                <Leaf className="w-3.5 h-3.5" />
                Guía Rápida en 1 Clic
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-espresso">
                ¿Qué necesita tu cabello hoy?
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar necesidad capilar"
              className="flex flex-wrap gap-2"
            >
              {HAIR_PROFILES.map((profile) => {
                const isSelected = profile.id === activeProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-terracotta text-white border-terracotta shadow-sm"
                        : "bg-white text-espresso border-espresso/15 hover:border-terracotta/50"
                    }`}
                  >
                    <span aria-hidden="true">{profile.emoji}</span>
                    <span>{profile.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProfile.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="mt-5 pt-5 border-t border-espresso/10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
            >
              <div className="lg:col-span-8 space-y-1">
                <p className="font-serif text-lg sm:text-xl font-semibold text-espresso">
                  {activeProfile.headline}
                </p>
                <p className="text-xs sm:text-sm text-espresso-muted leading-relaxed">
                  {activeProfile.summary}{" "}
                  <span className="text-espresso font-medium">
                    Tip: {activeProfile.applicationTip}
                  </span>
                </p>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-cream-warm/90 border border-espresso/10 px-4 py-3 text-xs space-y-1">
                <p className="text-espresso-muted">
                  <strong className="text-espresso">Frecuencia sugerida:</strong>{" "}
                  {activeProfile.recommendedFrequency}
                </p>
                <p className="text-terracotta font-semibold">
                  Presentación sugerida: {suggestedOffer.shortName} ($
                  {suggestedOffer.price} USD)
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 Real Product Presentations Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {PRODUCT_OFFERS.map((offer, idx) => {
            const qty = getItemQuantity(offer.id);
            const isRecommended = offer.id === activeProfile.recommendedOfferId;
            const questionMessage = `Hola ${BRAND_INFO.name} 🌿 Tengo una consulta sobre "${offer.name}" ($${offer.price} USD). ¿Me pueden ayudar?`;
            const questionUrl = `https://wa.me/${
              BRAND_INFO.whatsappNumber
            }?text=${encodeURIComponent(questionMessage)}`;

            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: EASE_EDITORIAL,
                }}
                className={`group flex flex-col justify-between rounded-[28px] bg-white overflow-hidden transition-all duration-300 ${
                  isRecommended
                    ? "ring-2 ring-terracotta shadow-[0_24px_54px_-18px_rgba(184,59,36,0.28)]"
                    : "border border-espresso/10 shadow-[0_12px_32px_-16px_rgba(36,25,20,0.1)] hover:border-espresso/25"
                }`}
              >
                <div>
                  {/* 4:5 Portrait Product Photo */}
                  <div className="relative aspect-[4/5] w-full bg-cream-warm overflow-hidden">
                    <Image
                      src={offer.image}
                      alt={offer.name}
                      fill
                      quality={90}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      className={`object-cover ${getOfferObjectPosition(
                        offer.id
                      )} transition-transform duration-700 group-hover:scale-[1.04]`}
                    />

                    {/* Offer Badge */}
                    <span
                      className={`absolute top-4 left-4 z-10 rounded-full px-3.5 py-1 text-[10px] uppercase tracking-[0.14em] font-bold shadow-sm ${
                        BADGE_CLASSES[offer.badgeTone]
                      }`}
                    >
                      {offer.badge}
                    </span>

                    {/* Recommended Indicator */}
                    {isRecommended ? (
                      <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 rounded-full bg-ink/90 backdrop-blur-sm text-amber px-3 py-1 text-[10px] uppercase tracking-[0.12em] font-bold shadow-sm">
                        <Check className="w-3 h-3" />
                        Sugerido
                      </span>
                    ) : null}

                    {/* In-Cart Indicator */}
                    {qty > 0 ? (
                      <span className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-1 rounded-full bg-ink/90 text-cream px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                        <Check className="w-3.5 h-3.5 text-amber" />
                        {qty} en tu pedido
                      </span>
                    ) : null}
                  </div>

                  {/* Product Details */}
                  <div className="p-5 sm:p-6 pb-4">
                    <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-espresso-light">
                      {offer.volumeLabel}
                    </p>

                    <h3 className="mt-1 font-serif text-2xl font-semibold text-espresso leading-snug">
                      {offer.name}
                    </h3>

                    <p className="mt-1 text-xs text-espresso-muted leading-relaxed">
                      {offer.subtitle}
                    </p>

                    {/* Price Row */}
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-sans text-2xl font-extrabold text-espresso tabular-nums">
                        ${offer.price.toFixed(2)}
                      </span>
                      <span className="text-xs font-semibold text-espresso-light uppercase">
                        USD
                      </span>
                      {offer.compareAtPrice ? (
                        <span className="text-sm text-espresso-light line-through tabular-nums">
                          ${offer.compareAtPrice.toFixed(2)}
                        </span>
                      ) : null}
                    </div>

                    {/* Concise Highlights */}
                    <ul className="mt-4 pt-4 border-t border-espresso/10 space-y-2 text-xs text-espresso-muted">
                      {offer.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="text-botanical font-bold mt-0.5"
                          >
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Controls & Transparent WhatsApp Inquiry */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 space-y-2.5">
                  {qty > 0 ? (
                    <div className="flex items-center justify-between gap-2 rounded-full bg-ink text-cream px-4 py-2.5 shadow-sm">
                      <div className="text-left">
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-amber font-bold">
                          En tu pedido
                        </span>
                        <span className="text-xs font-semibold tabular-nums">
                          ${(offer.price * qty).toFixed(2)} USD
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(offer.id, qty - 1)}
                          aria-label={`Quitar una unidad de ${offer.name}`}
                          className="w-8 h-8 rounded-full bg-ink-soft hover:bg-white/20 text-cream flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          aria-live="polite"
                          className="min-w-[20px] text-center text-sm font-bold text-amber tabular-nums"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(offer.id, qty + 1)}
                          aria-label={`Sumar una unidad de ${offer.name}`}
                          className="w-8 h-8 rounded-full bg-amber hover:bg-amber-deep text-ink flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddItem(offer)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-terracotta text-cream font-semibold text-xs sm:text-sm py-3.5 px-5 transition-colors cursor-pointer shadow-sm"
                    >
                      <ShoppingBag className="w-4 h-4 text-amber" />
                      <span>Añadir a mi pedido</span>
                    </button>
                  )}

                  <a
                    href={questionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-botanical hover:text-espresso transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>¿Dudas? Pregúntanos por WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
