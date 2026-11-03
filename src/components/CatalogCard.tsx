"use client";

import { useState, useId } from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { CatalogLine, KitOption } from "@/types/catalog";
import { BRAND_INFO } from "@/data/catalogLines";

interface CatalogCardProps {
  line: CatalogLine;
  selectedKit: KitOption;
  onSelectKit: (kit: KitOption) => void;
}

export function CatalogCard({
  line,
  selectedKit,
  onSelectKit,
}: CatalogCardProps) {
  const [bannerSrc, setBannerSrc] = useState<string>(line.bannerImage);
  const uniqueId = useId();
  const curvePathId = `ingredient-arc-${line.id}-${uniqueId.replace(/:/g, "")}`;

  // Pre-filled commercial WhatsApp message based on active selection
  const whatsappMessage = `¡Hola! Quiero pedir el Kit de ${line.ingredientName} - ${selectedKit.label} (${selectedKit.size}) de $${selectedKit.price}`;
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <motion.article
      key={line.id}
      id={`panel-${line.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${line.id}`}
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full rounded-3xl bg-[#F4E9DF] text-[#23170E] shadow-[0_28px_65px_-15px_rgba(0,0,0,0.85)] border border-[#E6D7C8] overflow-hidden p-3.5 sm:p-6"
    >
      {/* Subtle Top Luxury Badge */}
      <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold text-[#6B4423]">
          <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          {line.benefitBadge}
        </span>
        <span className="text-[10.5px] sm:text-[11px] font-medium text-[#7A593E]">
          Toque un kit para elegir
        </span>
      </div>

      {/* Top High-Res Ingredient Header Photo (h-36 object-cover full width) */}
      <div className="relative w-full h-36 rounded-2xl overflow-hidden shadow-inner border border-[#E2D1C0] bg-[#E6D7C8]">
        {/* Modern Web Guidance (`optimize-image-priority`): fetchpriority="low" on interaction-revealed catalog images */}
        <img
          src={bannerSrc}
          alt={`Ingrediente natural: ${line.ingredientName}`}
          fetchPriority="low"
          loading="lazy"
          onError={() => {
            if (line.bannerFallbackUrl && bannerSrc !== line.bannerFallbackUrl) {
              setBannerSrc(line.bannerFallbackUrl);
            }
          }}
          className="w-full h-36 object-cover transition-transform duration-700 hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"
        />
        <span className="absolute bottom-2.5 left-3 rounded-full bg-[#23170E]/80 backdrop-blur-md px-3 py-0.5 text-[10.5px] sm:text-[11px] font-medium tracking-wider uppercase text-[#F4E9DF]">
          {line.emoji} Línea {line.ingredientName} • {line.tagline}
        </span>
      </div>

      {/* Internal Split Layout (2 Columns on both 375px Mobile and Desktop) */}
      <div className="mt-3.5 grid grid-cols-12 gap-1.5 sm:gap-4 items-center">
        {/* LEFT COLUMN: Interactive Kit Options ("Producto 1" & "Producto 2") */}
        <div
          role="radiogroup"
          aria-label={`Opciones de Kit de ${line.ingredientName}`}
          className="col-span-7 flex flex-col gap-2.5"
        >
          {line.kits.map((kit) => {
            const isSelected = kit.id === selectedKit.id;

            return (
              <button
                key={kit.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectKit(kit)}
                className={`group relative w-full text-left rounded-2xl p-2 sm:p-3.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A381E] ${
                  isSelected
                    ? "bg-white/70 border border-[#8C5828]/60 shadow-[0_8px_22px_-6px_rgba(58,34,16,0.18)]"
                    : "bg-transparent border border-transparent hover:bg-white/35 hover:border-[#D5C0AA]"
                }`}
              >
                {/* Header Row: Product Title + Connecting White Line + Floating White Price Bubble */}
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border transition-colors shrink-0 ${
                          isSelected
                            ? "bg-[#3A2210] border-[#3A2210] text-white"
                            : "border-[#8C5828]/50 bg-white/60 text-transparent"
                        }`}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <h4 className="font-serif font-bold text-[18px] sm:text-[22px] leading-none text-[#1A110B] tracking-tight">
                        {kit.label}
                      </h4>
                    </div>
                    {/* Signature Horizontal White Line connecting to Price Bubble */}
                    <div
                      aria-hidden="true"
                      className={`mt-1.5 h-[2px] w-full rounded-full transition-colors ${
                        isSelected ? "bg-[#8C5828]/50" : "bg-white/95"
                      }`}
                    />
                  </div>

                  {/* Floating Circular White Price Bubble ($30 / $40) */}
                  <div
                    className={`shrink-0 rounded-full w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center font-sans font-bold text-[13px] sm:text-[14px] shadow-md transition-all duration-300 ${
                      isSelected
                        ? "bg-[#3A2210] text-[#F4E9DF] ring-2 ring-amber-500/40 scale-105"
                        : "bg-white text-[#23170E] group-hover:scale-105"
                    }`}
                  >
                    ${kit.price}
                  </div>
                </div>

                {/* Size Subtitle (500ML / 900ML) */}
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-sans text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#4A301D]">
                    {kit.size}
                  </span>
                  {kit.badge ? (
                    <span className="hidden sm:inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-900/10 text-[#6B4423]">
                      {kit.badge}
                    </span>
                  ) : null}
                </div>

                {/* Exact Kit Items List */}
                <ul className="mt-1 space-y-0.5 text-[11px] sm:text-[13px] leading-[1.3] text-[#2F2015] font-medium">
                  {kit.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Concentric SVG Arc + Decorative Sand Circle + Bottles PNG (Zero Overlap at 375px) */}
        <div className="col-span-5 flex flex-col items-center justify-center relative select-none">
          <div className="relative w-full max-w-[160px] sm:max-w-[215px] aspect-[220/235] flex items-center justify-center">
            {/* Unified SVG Coordinate System: Decorative Circle (r=74) & Concentric Text Arc (R=80) */}
            <svg
              viewBox="0 0 220 235"
              className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                {/* Exact concentric semicircle arc (center 110,132; radius R=80) hugging the circle (r=74) with a fixed 6-unit gap */}
                <path
                  id={curvePathId}
                  d="M 30,132 A 80,80 0 0,1 190,132"
                  fill="none"
                />
                <radialGradient id={`sandGlow-${line.id}`} cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#F4E9DF" stopOpacity="0.45" />
                  <stop offset="100%" stopColor={line.circleBgColor} stopOpacity="1" />
                </radialGradient>
              </defs>

              {/* Decorative Darker Sand Circle (#E6D7C8) inside the same viewBox so it never shifts relative to text */}
              <circle
                cx="110"
                cy="132"
                r="74"
                fill={line.circleBgColor}
                stroke="#D9C5B2"
                strokeWidth="1.5"
              />
              <circle
                cx="110"
                cy="132"
                r="71"
                fill={`url(#sandGlow-${line.id})`}
              />

              {/* Arched Ingredient Name ("Almendra") */}
              <text
                fill="#1A110B"
                fontSize="24"
                className="font-serif font-semibold tracking-[0.06em]"
              >
                <textPath
                  href={`#${curvePathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {line.ingredientName}
                </textPath>
              </text>
            </svg>

            {/* Product Bottles Transparent PNG positioned over the SVG Circle (cy=132/235) */}
            <div className="relative z-20 mt-[14%] w-[76%] flex items-center justify-center">
              <motion.img
                key={`${line.id}-${selectedKit.id}`}
                initial={{ scale: 0.94, y: 3 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                src={line.productRenderImage}
                alt={`Envases del Kit de ${line.ingredientName}`}
                fetchPriority="low"
                loading="lazy"
                className="w-full h-auto object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Active Size Pill Floating at Bottom of Circle */}
            <span className="absolute bottom-1 z-30 rounded-full bg-[#3A2210] text-amber-100 border border-amber-400/40 px-2.5 py-0.5 text-[9.5px] sm:text-[11px] font-semibold tracking-wider uppercase shadow-md whitespace-nowrap">
              {selectedKit.label} • {selectedKit.size}
            </span>
          </div>
        </div>
      </div>

      {/* Commercial Footer Button inside the Card */}
      <div className="mt-4 pt-3.5 border-t border-[#E4D4C4] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <p className="text-[10.5px] uppercase tracking-wider font-semibold text-[#7A593E]">
            Selección activa en catálogo
          </p>
          <p className="text-sm font-serif font-bold text-[#23170E]">
            Kit de {line.ingredientName} — {selectedKit.label} (
            {selectedKit.size}) •{" "}
            <span className="text-[#8C5828] font-sans font-extrabold">
              ${selectedKit.price} USD
            </span>
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#3A2210] hover:bg-[#261509] text-white font-sans font-semibold text-xs sm:text-sm px-5 py-3 shadow-[0_10px_25px_-5px_rgba(58,34,16,0.55)] border border-[#5A381E] transition-all duration-300 hover:scale-[1.02] active:scale-[0.99]"
        >
          <MessageCircle className="w-4 h-4 text-amber-300 shrink-0" />
          <span>Pedir este Kit por WhatsApp</span>
          <span className="rounded-full bg-amber-400/20 border border-amber-300/30 px-2 py-0.5 text-xs font-bold text-amber-200">
            ${selectedKit.price}
          </span>
        </a>
      </div>
    </motion.article>
  );
}
