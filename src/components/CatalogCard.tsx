"use client";

import { useState, useId } from "react";
import { motion } from "framer-motion";
import { Check, Plus, Minus, ShoppingBag, Sparkles } from "lucide-react";
import { CatalogLine, KitOption } from "@/types/catalog";

interface CatalogCardProps {
  line: CatalogLine;
  getQuantity: (kitId: string) => number;
  onAddKit: (line: CatalogLine, kit: KitOption) => void;
  onRemoveKit: (kitId: string) => void;
}

export function CatalogCard({
  line,
  getQuantity,
  onAddKit,
  onRemoveKit,
}: CatalogCardProps) {
  const [activePreviewKit, setActivePreviewKit] = useState<KitOption>(
    line.kits[0]
  );
  const uniqueId = useId();
  const curvePathId = `ingredient-arc-${line.id}-${uniqueId.replace(/:/g, "")}`;

  const totalInLine = line.kits.reduce(
    (sum, k) => sum + getQuantity(k.id),
    0
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-full rounded-3xl bg-white text-[#1E140E] overflow-hidden p-4 sm:p-6 transition-all ${
        totalInLine > 0
          ? "ring-2 ring-[#B83B24] shadow-[0_24px_50px_-15px_rgba(184,59,36,0.25)]"
          : "border border-[#E5D5C3] shadow-[0_14px_35px_-15px_rgba(30,20,14,0.1)]"
      }`}
    >
      {/* Top Benefit Eyebrow */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-bold text-[#B83B24]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          {line.benefitBadge}
        </span>
        {totalInLine > 0 ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1E140E] text-[#F2B84B] px-3 py-0.5 text-[11px] font-bold">
            <Check className="w-3 h-3 stroke-[3]" />
            {totalInLine} en tu bolsa
          </span>
        ) : (
          <span className="text-[11px] font-medium text-[#85654E]">
            Elige 500ML o 900ML
          </span>
        )}
      </div>

      {/* Line Title & Description */}
      <div className="mb-4">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E140E]">
          {line.emoji} Línea {line.ingredientName}
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-[#5A4232] mt-0.5">
          {line.tagline}
        </p>
        <p className="mt-1.5 text-xs text-[#5A4232] leading-relaxed">
          {line.description}
        </p>

        {/* Active Ingredient Pills */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {line.keyIngredients.map((ing) => (
            <span
              key={ing}
              className="rounded-full bg-[#F5ECE1] border border-[#E5D5C3] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5A4232]"
            >
              ✦ {ing}
            </span>
          ))}
        </div>
      </div>

      {/* Split Layout: Left Kit Options (500ML vs 900ML) + Right Circular Studio Photo */}
      <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center pt-2 border-t border-[#F3EAE0]">
        {/* LEFT COLUMN: Kit 500ML ($30) & Kit 900ML ($40) */}
        <div
          aria-label={`Opciones de Kit de ${line.ingredientName}`}
          className="col-span-12 sm:col-span-7 flex flex-col gap-2.5"
        >
          {line.kits.map((kit) => {
            const qty = getQuantity(kit.id);
            const isSelected = qty > 0;

            return (
              <div
                key={kit.id}
                onClick={() => {
                  setActivePreviewKit(kit);
                  onAddKit(line, kit);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivePreviewKit(kit);
                    onAddKit(line, kit);
                  }
                }}
                className={`group relative w-full text-left rounded-2xl p-3 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#FBF7F2] border-2 border-[#B83B24] shadow-sm"
                    : "bg-[#F5ECE1]/70 border border-[#E5D5C3] hover:bg-[#F3EAE0] hover:border-[#C98A22]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif font-bold text-lg sm:text-xl text-[#1E140E]">
                        {kit.label}
                      </span>
                      {kit.badge ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#1E140E]/10 text-[#1E140E]">
                          {kit.badge}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Circular Price Pill ($30 / $40) */}
                  <div
                    className={`shrink-0 rounded-full px-3 py-1 font-sans font-extrabold text-sm shadow-sm transition-all ${
                      isSelected
                        ? "bg-[#B83B24] text-white"
                        : "bg-white text-[#1E140E] border border-[#D4BEA7]"
                    }`}
                  >
                    ${kit.price} USD
                  </div>
                </div>

                {/* Kit Items List */}
                <ul className="mt-1.5 space-y-0.5 text-[11.5px] text-[#5A4232]">
                  {kit.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>

                {/* Interactive Add / Quantity Stepper */}
                <div className="mt-2.5 pt-2 border-t border-[#E5D5C3]/80 flex items-center justify-between">
                  {isSelected ? (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="w-full flex items-center justify-between rounded-xl bg-[#1E140E] text-white px-3 py-1.5"
                    >
                      <span className="text-[11px] font-bold text-[#F2B84B]">
                        En tu bolsa ({qty})
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onRemoveKit(kit.id)}
                          aria-label={`Quitar ${kit.label} de ${line.ingredientName}`}
                          className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#F2B84B] min-w-[14px] text-center">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddKit(line, kit)}
                          aria-label={`Sumar ${kit.label} de ${line.ingredientName}`}
                          className="w-6 h-6 rounded-full bg-[#F2B84B] hover:bg-[#F9D47E] text-[#1E140E] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[2.5]" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B83B24] group-hover:text-[#1E140E]">
                      <ShoppingBag className="w-3.5 h-3.5" />+ Añadir Ritual{" "}
                      {kit.size} (${kit.price})
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Concentric SVG Arc + AI Studio Product Photo */}
        <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-center relative select-none mt-2 sm:mt-0">
          <div className="relative w-full max-w-[195px] aspect-[220/235] flex items-center justify-center">
            <svg
              viewBox="0 0 220 235"
              className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={curvePathId}
                  d="M 28,132 A 82,82 0 0,1 192,132"
                  fill="none"
                />
              </defs>

              <circle
                cx="110"
                cy="132"
                r="76"
                fill={line.circleBgColor}
                stroke="#D4BEA7"
                strokeWidth="2"
              />

              <text
                fill="#1E140E"
                fontSize="21"
                className="font-serif font-bold tracking-[0.08em] uppercase"
              >
                <textPath
                  href={`#${curvePathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {line.shortName}
                </textPath>
              </text>
            </svg>

            {/* Circular Masked AI Studio Product Image inside the Concentric Circle */}
            <div className="relative z-20 mt-[14%] w-[66%] aspect-square rounded-full overflow-hidden border-2 border-white shadow-md">
              <motion.img
                key={`${line.id}-${activePreviewKit.id}`}
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35 }}
                src={line.productRenderImage}
                alt={`Ritual de ${line.ingredientName}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <span className="absolute bottom-1 z-30 rounded-full bg-[#1E140E] text-[#F2B84B] px-3 py-0.5 text-[10px] font-bold tracking-wider uppercase shadow">
              {line.emoji} 4 Productos
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
