"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  ShoppingBag,
  Trash2,
  ChevronUp,
  ChevronDown,
  Plus,
  Minus,
} from "lucide-react";
import { CartItem } from "@/types/catalog";
import { BRAND_INFO } from "@/data/catalogLines";

interface StickyOrderBarProps {
  cartItems: CartItem[];
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onClear: () => void;
}

export function StickyOrderBar({
  cartItems,
  onIncrement,
  onDecrement,
  onClear,
}: StickyOrderBarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Build itemized WhatsApp order message (exact tembleques-anita e-commerce checkout format)
  const buildWhatsAppUrl = () => {
    const lines = cartItems.map(
      (item) =>
        `• ${item.name} (${item.subtitle}) x${item.quantity} — $${(
          item.price * item.quantity
        ).toFixed(2)}`
    );

    const message = [
      `¡Hola! 🌿 Me gustaría hacer el siguiente pedido en *${BRAND_INFO.name} / Delicia E Coco*:`,
      "",
      ...lines,
      "",
      `*Total estimado: $${totalPrice.toFixed(2)} USD*`,
      "",
      "¿Me pueden confirmar disponibilidad y datos de envío? ¡Muchas gracias!",
    ].join("\n");

    return `https://wa.me/${
      BRAND_INFO.whatsappNumber
    }?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatePresence>
      {totalItems > 0 ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3.5 inset-x-0 z-50 mx-auto w-full max-w-3xl px-3.5 sm:px-6 pointer-events-none"
        >
          <div className="pointer-events-auto rounded-3xl bg-[#140C07]/95 backdrop-blur-xl border border-amber-500/45 shadow-[0_24px_60px_rgba(0,0,0,0.95)] overflow-hidden">
            {/* Expandable Cart Items List */}
            <AnimatePresence initial={false}>
              {isDrawerOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-b border-[#3A2210] px-4 pt-3.5 pb-3 max-h-60 overflow-y-auto space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-amber-300/90 font-semibold uppercase tracking-wider pb-1">
                    <span>Productos en tu bolsa ({totalItems})</span>
                    <button
                      type="button"
                      onClick={onClear}
                      className="inline-flex items-center gap-1 text-rose-300 hover:text-rose-200 text-[11px] font-medium cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Vaciar bolsa
                    </button>
                  </div>

                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-[#22140B] border border-[#3A2210] px-3 py-2"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-serif font-bold text-sm text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#D5C0AA] truncate">
                          {item.subtitle} • ${item.price.toFixed(2)} c/u
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-bold text-amber-300 mr-1">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Quitar ${item.name}`}
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white min-w-[16px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(item.id)}
                          aria-label={`Añadir ${item.name}`}
                          className="w-6 h-6 rounded-full bg-amber-500 hover:bg-amber-400 text-[#140C06] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[2.5]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Main Sticky Checkout Bar Row */}
            <div className="p-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Left Info + Toggle Drawer */}
              <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen((prev) => !prev)}
                  className="flex items-center gap-3 text-left group cursor-pointer"
                >
                  <div className="relative w-10 h-10 rounded-2xl bg-[#3A2210] border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-amber-500 text-[#140C06] font-sans font-extrabold text-[11px] flex items-center justify-center shadow">
                      {totalItems}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-amber-300 font-bold">
                        Tu Selección
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-[#D5C0AA] group-hover:text-white underline underline-offset-2">
                        {isDrawerOpen ? (
                          <>
                            Ocultar <ChevronDown className="w-3 h-3" />
                          </>
                        ) : (
                          <>
                            Ver detalle <ChevronUp className="w-3 h-3" />
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#F4E9DF] font-medium truncate">
                      {totalItems}{" "}
                      {totalItems === 1
                        ? "producto seleccionado"
                        : "productos seleccionados"}{" "}
                      ·{" "}
                      <strong className="font-sans text-sm sm:text-base font-extrabold text-amber-300">
                        ${totalPrice.toFixed(2)} USD
                      </strong>
                    </p>
                  </div>
                </button>

                {/* Mobile Clear Button */}
                <button
                  type="button"
                  onClick={onClear}
                  className="sm:hidden text-xs text-[#D5C0AA]/80 hover:text-white px-2 py-1 rounded-lg border border-white/10 cursor-pointer"
                >
                  Limpiar
                </button>
              </div>

              {/* Right Actions: Limpiar + Pedir por WhatsApp */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onClear}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#5A381E] hover:border-amber-500/40 bg-[#24150B] text-[#D5C0AA] hover:text-white text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Limpiar</span>
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#140C06] font-sans font-extrabold text-xs sm:text-sm px-5 py-3 shadow-[0_8px_25px_rgba(245,158,11,0.4)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                  <span>Pedir por WhatsApp</span>
                  <span className="rounded-full bg-[#140C06]/15 px-2 py-0.5 text-xs font-extrabold">
                    ${totalPrice.toFixed(2)}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
