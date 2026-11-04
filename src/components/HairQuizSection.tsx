"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  RotateCcw,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { BRAND_INFO, storeProducts } from "@/data/catalogLines";
import { StoreProduct } from "@/types/catalog";

interface HairQuizSectionProps {
  onAddProduct: (product: StoreProduct) => void;
}

const TEXTURE_OPTIONS = [
  {
    id: "rizado",
    title: "Rizado o Afro Natural",
    subtitle: "Rizos definidos, espirales o afro con sed de humectación",
    emoji: "➰",
  },
  {
    id: "ondulado",
    title: "Ondulado o con Frizz",
    subtitle: "Ondas naturales que buscan control de volumen y brillo",
    emoji: "🌊",
  },
  {
    id: "liso",
    title: "Liso o Hebra Fina",
    subtitle: "Busca movimiento, densidad folicular y limpieza gentil",
    emoji: "✨",
  },
  {
    id: "procesado",
    title: "Teñido, Decolorado o Keratina",
    subtitle: "Requiere reconstrucción sin sal para cuidar el proceso",
    emoji: "💫",
  },
];

const GOAL_OPTIONS = [
  {
    id: "coco",
    title: "Hidratación Intensa & Brillo Espejo",
    subtitle: "Ideal para devolver suavidad y elasticidad con Coco Virgen",
    emoji: "🥥",
  },
  {
    id: "almendra",
    title: "Reparación Profunda & Nutrición",
    subtitle: "Rescata hebras quebradizas o porosas con Almendra Dulce",
    emoji: "🌰",
  },
  {
    id: "romero",
    title: "Frenar la Caída & Acelerar Crecimiento",
    subtitle: "Fortalece la raíz y activa nuevos folículos con Romero",
    emoji: "🌿",
  },
  {
    id: "argan",
    title: "Control Frizz & Efecto Seda",
    subtitle: "Disciplina, sella puntas abiertas y aporta brillo dorado",
    emoji: "✨",
  },
];

const SIZE_OPTIONS = [
  {
    id: "500",
    title: "Ritual Personal 500ML — $30 USD",
    subtitle: "Shampoo 500ml + Acond. 500ml + Mascarilla 600g + Tónico 500ml",
    badge: "Favorito Inicial",
  },
  {
    id: "900",
    title: "Ritual Familiar 900ML — $40 USD",
    subtitle: "Shampoo 900ml + Acond. 900ml + Mascarilla 600g + Tónico 500ml",
    badge: "Ahorra 25% • Más Rentable",
  },
];

export function HairQuizSection({ onAddProduct }: HairQuizSectionProps) {
  const [selectedTexture, setSelectedTexture] = useState<string>("rizado");
  const [selectedGoal, setSelectedGoal] = useState<string>("coco");
  const [selectedSize, setSelectedSize] = useState<string>("500");
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  const recommendedProductId = `${selectedGoal}-${selectedSize}`;
  const recommendedProduct =
    storeProducts.find((p) => p.id === recommendedProductId) ??
    storeProducts[0];

  const selectedTextureObj =
    TEXTURE_OPTIONS.find((t) => t.id === selectedTexture) ??
    TEXTURE_OPTIONS[0];
  const selectedGoalObj =
    GOAL_OPTIONS.find((g) => g.id === selectedGoal) ?? GOAL_OPTIONS[0];

  const quizWhatsappMessage = [
    `¡Hola ${BRAND_INFO.name}! 🌿 Acabo de hacer el *Test Capilar* en su web:`,
    `• Mi tipo de cabello: *${selectedTextureObj.title}*`,
    `• Mi meta principal: *${selectedGoalObj.title}*`,
    `• Mi ritual recomendado: *${recommendedProduct.name} ($${recommendedProduct.price} USD)*`,
    "",
    "¿Me brindan asesoría para realizar mi pedido?",
  ].join("\n");

  const quizWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(quizWhatsappMessage)}`;

  const handleAddRecommended = () => {
    onAddProduct(recommendedProduct);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <section
      id="test-capilar"
      aria-label="Diagnóstico Capilar Personalizado"
      className="py-16 sm:py-20 bg-[#F3EAE0] border-y border-[#E5D5C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E140E] text-[#F2B84B] px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Diagnóstico Botánico Interactivo
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[#1E140E]">
            Descubre Tu Ritual Ideal en{" "}
            <span className="italic font-normal text-[#B83B24]">3 Pasos</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5A4232]">
            Al igual que en las mejores casas de cosmética limpia del mundo,
            personalizamos tu rutina según tu textura, meta capilar y tamaño
            preferido.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7 COLS: 3 Interactive Step Selectors */}
          <div className="lg:col-span-7 space-y-6 bg-[#FBF7F2] rounded-3xl p-5 sm:p-7 border border-[#E5D5C3] shadow-sm">
            {/* STEP 1: Hair Texture */}
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B83B24]">
                Paso 01 • Tu Textura Natural
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E140E] mt-0.5">
                ¿Cómo describirías tu cabello actual?
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TEXTURE_OPTIONS.map((option) => {
                  const active = selectedTexture === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedTexture(option.id)}
                      className={`text-left rounded-2xl p-3.5 transition-all cursor-pointer border ${
                        active
                          ? "bg-[#1E140E] text-[#FBF7F2] border-[#1E140E] shadow-md"
                          : "bg-white text-[#1E140E] border-[#E5D5C3] hover:border-[#B83B24]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base">{option.emoji}</span>
                        {active ? (
                          <CheckCircle2 className="w-4 h-4 text-[#F2B84B]" />
                        ) : null}
                      </div>
                      <p className="font-serif font-bold text-base mt-1">
                        {option.title}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 leading-snug ${
                          active ? "text-[#E5D5C3]" : "text-[#5A4232]"
                        }`}
                      >
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Primary Hair Goal */}
            <div className="pt-4 border-t border-[#E5D5C3]">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B83B24]">
                Paso 02 • Tu Meta Capilar Principal
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E140E] mt-0.5">
                ¿Qué beneficio deseas potenciar desde el primer lavado?
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GOAL_OPTIONS.map((option) => {
                  const active = selectedGoal === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedGoal(option.id)}
                      className={`text-left rounded-2xl p-3.5 transition-all cursor-pointer border ${
                        active
                          ? "bg-[#B83B24] text-white border-[#B83B24] shadow-md"
                          : "bg-white text-[#1E140E] border-[#E5D5C3] hover:border-[#B83B24]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base">{option.emoji}</span>
                        {active ? (
                          <CheckCircle2 className="w-4 h-4 text-[#F2B84B]" />
                        ) : null}
                      </div>
                      <p className="font-serif font-bold text-base mt-1">
                        {option.title}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 leading-snug ${
                          active ? "text-white/90" : "text-[#5A4232]"
                        }`}
                      >
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Ritual Size */}
            <div className="pt-4 border-t border-[#E5D5C3]">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B83B24]">
                Paso 03 • Tamaño de tu Ritual
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E140E] mt-0.5">
                Elige la presentación de tu Kit de 4 Pasos
              </h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SIZE_OPTIONS.map((option) => {
                  const active = selectedSize === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedSize(option.id)}
                      className={`text-left rounded-2xl p-3.5 transition-all cursor-pointer border ${
                        active
                          ? "bg-[#1E140E] text-[#FBF7F2] border-[#1E140E] shadow-md"
                          : "bg-white text-[#1E140E] border-[#E5D5C3] hover:border-[#1E140E]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            active
                              ? "bg-[#F2B84B] text-[#1E140E]"
                              : "bg-[#F3EAE0] text-[#5A4232]"
                          }`}
                        >
                          {option.badge}
                        </span>
                        {active ? (
                          <CheckCircle2 className="w-4 h-4 text-[#F2B84B]" />
                        ) : null}
                      </div>
                      <p className="font-serif font-bold text-base mt-1.5">
                        {option.title}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 leading-snug ${
                          active ? "text-[#E5D5C3]" : "text-[#5A4232]"
                        }`}
                      >
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: Live Personalized Ritual Recommendation Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={recommendedProduct.id + selectedTexture}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl bg-white border-2 border-[#B83B24] shadow-[0_24px_60px_-15px_rgba(30,20,14,0.18)] overflow-hidden"
              >
                <div className="bg-[#1E140E] text-[#FBF7F2] px-5 py-3 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#F2B84B]">
                    ✦ Tu Prescripción Botánica Ideal
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTexture("rizado");
                      setSelectedGoal("coco");
                      setSelectedSize("500");
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-[#E5D5C3] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reiniciar
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-[#F3EAE0] mb-4">
                    <img
                      src={recommendedProduct.image}
                      alt={recommendedProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#1E140E] text-[#F2B84B] px-3.5 py-1 text-sm font-extrabold shadow">
                      ${recommendedProduct.price.toFixed(2)} USD
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="rounded-full bg-[#F5ECE1] px-2.5 py-0.5 text-[11px] font-semibold text-[#5A4232]">
                      {selectedTextureObj.emoji} {selectedTextureObj.title}
                    </span>
                    <span className="rounded-full bg-[#B83B24]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#B83B24]">
                      {recommendedProduct.emoji} Línea{" "}
                      {recommendedProduct.ingredientLine}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E140E]">
                    {recommendedProduct.name}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-[#5A4232] leading-relaxed">
                    {recommendedProduct.description}
                  </p>

                  <div className="mt-4 rounded-2xl bg-[#FBF7F2] border border-[#E5D5C3] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E140E] mb-1.5">
                      Incluye tu ritual completo de 4 pasos:
                    </p>
                    <ul className="space-y-1 text-xs text-[#5A4232]">
                      {recommendedProduct.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <span className="text-[#1E6B38] font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={handleAddRecommended}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] font-bold text-sm py-3.5 px-6 shadow-lg transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {addedFeedback
                          ? "¡Añadido a tu Bolsa con Éxito! ✓"
                          : `Añadir Mi Ritual a la Bolsa — $${recommendedProduct.price.toFixed(
                              2
                            )}`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={quizWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E6B38]/10 hover:bg-[#1E6B38]/20 text-[#144926] border border-[#1E6B38]/30 font-bold text-xs py-3 px-5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enviar mi Diagnóstico a una Asesora en WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
