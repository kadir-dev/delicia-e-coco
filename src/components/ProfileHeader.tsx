"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { BRAND_INFO } from "@/data/catalogLines";

export function ProfileHeader() {
  return (
    <header className="relative z-20 flex flex-col items-center text-center pt-6 pb-5 px-4">
      {/* Avatar with Luxury Bronze/Amber Halo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative group mb-5"
      >
        {/* Ambient golden aura */}
        <div
          aria-hidden="true"
          className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-amber-500/25 via-amber-300/10 to-transparent blur-md transition-opacity duration-500 group-hover:opacity-100 opacity-75"
        />

        {/* Circular Avatar Container */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-b from-amber-400/40 via-amber-500/20 to-[#3A2210]/60 border border-amber-500/30 shadow-[0_12px_35px_rgba(0,0,0,0.75)]">
          <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
            {/* Modern Web Guidance (`optimize-image-priority`): Elevate LCP candidate with fetchpriority="high" */}
            <img
              src={BRAND_INFO.avatarUrl}
              alt={`${BRAND_INFO.name} - ${BRAND_INFO.subBrand}`}
              fetchPriority="high"
              width={128}
              height={128}
              className="w-full h-full object-cover scale-[1.06] transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Subtle Botanical Boutique Badge */}
        <span
          title="Cosmética Natural Certificada"
          className="absolute -bottom-1 right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#261509] border border-amber-500/40 text-amber-300 shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </span>
      </motion.div>

      {/* Sub-brand Eyebrow */}
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-amber-300/80 font-medium mb-1.5"
      >
        {BRAND_INFO.subBrand}
      </motion.span>

      {/* Main Editorial Title (HATOR) */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.16 }}
        className="font-serif text-4xl sm:text-5xl font-light tracking-[0.25em] uppercase text-white pl-[0.25em] drop-shadow-[0_2px_12px_rgba(255,255,255,0.12)]"
      >
        {BRAND_INFO.name}
      </motion.h1>

      {/* Slogan with Botanical Details */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.24 }}
        className="mt-3 text-base sm:text-lg text-[#F4E9DF]/95 font-normal tracking-wide flex items-center justify-center gap-2 max-w-md"
      >
        <span aria-hidden="true" className="text-lg sm:text-xl select-none">
          🌿
        </span>
        <span className="font-serif italic text-lg sm:text-xl text-amber-50/95">
          &ldquo;{BRAND_INFO.slogan}&rdquo;
        </span>
        <span aria-hidden="true" className="text-lg sm:text-xl select-none">
          🌿
        </span>
      </motion.p>
    </header>
  );
}
