"use client";

import { motion } from "framer-motion";
import { CatalogLine } from "@/types/catalog";

interface IngredientTabsProps {
  lines: CatalogLine[];
  activeLineId: string;
  onSelectLine: (lineId: string) => void;
}

export function IngredientTabs({
  lines,
  activeLineId,
  onSelectLine,
}: IngredientTabsProps) {
  return (
    <div className="mb-4">
      <div
        role="tablist"
        aria-label="Seleccionar línea de ingrediente"
        className="flex items-center gap-2 overflow-x-auto py-1.5 px-1 no-scrollbar"
      >
        {lines.map((line) => {
          const isActive = line.id === activeLineId;

          return (
            <button
              key={line.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${line.id}`}
              id={`tab-${line.id}`}
              onClick={() => onSelectLine(line.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
                isActive
                  ? "text-[#160F0A] font-semibold"
                  : "text-[#E6D7C8] hover:text-white bg-[#261509]/85 border border-[#5A381E]/70"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="activeIngredientPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F4E9DF] via-amber-100 to-[#E6D7C8] shadow-[0_6px_20px_rgba(244,233,223,0.28)]"
                />
              ) : null}

              <span className="relative z-10 flex items-center gap-1.5">
                <span aria-hidden="true" className="text-sm sm:text-base">
                  {line.emoji}
                </span>
                <span>{line.ingredientName}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
