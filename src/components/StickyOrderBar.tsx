"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { SelectedOrder } from "@/types/catalog";
import { BRAND_INFO } from "@/data/catalogLines";

interface StickyOrderBarProps {
  selectedOrder: SelectedOrder | null;
  visible: boolean;
}

export function StickyOrderBar({
  selectedOrder,
  visible,
}: StickyOrderBarProps) {
  if (!selectedOrder) return null;

  const { line, kit } = selectedOrder;
  const whatsappMessage = `¡Hola! Quiero pedir el Kit de ${line.ingredientName} - ${kit.label} (${kit.size}) de $${kit.price}`;
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3.5 inset-x-0 z-50 mx-auto w-full max-w-[480px] px-3.5 sm:px-6 pointer-events-none"
        >
          <div className="pointer-events-auto rounded-2xl bg-[#120B07]/88 backdrop-blur-xl border border-amber-500/35 shadow-[0_20px_50px_rgba(0,0,0,0.92)] p-3 sm:px-4 sm:py-3.5 flex items-center justify-between gap-2.5">
            {/* Selected Kit Summary */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-amber-300/90 font-semibold">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>Resumen de tu ritual</span>
              </div>
              <p className="mt-0.5 text-xs sm:text-[13.5px] text-[#F4E9DF] font-medium truncate">
                Kit seleccionado:{" "}
                <strong className="font-serif text-sm sm:text-base font-bold text-white">
                  {line.ingredientName} {kit.size}
                </strong>{" "}
                <span className="text-amber-300 font-bold">(${kit.price})</span>
              </p>
            </div>

            {/* Direct WhatsApp Conversion CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#140C06] font-sans font-bold text-xs sm:text-[13px] px-3.5 py-2.5 shadow-[0_6px_20px_rgba(245,158,11,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Enviar pedido a WhatsApp</span>
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
