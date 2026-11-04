"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  ShoppingBag,
  Trash2,
  ChevronUp,
  ChevronDown,
  Plus,
  Minus,
  Sparkles,
  X,
} from "lucide-react";
import { CartItem } from "@/types/catalog";
import { BRAND_INFO } from "@/data/catalogLines";

interface StickyOrderBarProps {
  cartItems: CartItem[];
  isCartDrawerOpen?: boolean;
  onCloseCartDrawer?: () => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onClear: () => void;
}

export function StickyOrderBar({
  cartItems,
  isCartDrawerOpen = false,
  onCloseCartDrawer,
  onIncrement,
  onDecrement,
  onClear,
}: StickyOrderBarProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (isCartDrawerOpen) {
      setIsDrawerOpen(true);
    }
  }, [isCartDrawerOpen]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const freeShippingThreshold = 30;
  const progressPercent = Math.min(
    100,
    Math.round((totalPrice / freeShippingThreshold) * 100)
  );

  const buildWhatsAppUrl = () => {
    const lines = cartItems.map(
      (item) =>
        `• ${item.name} (${item.subtitle}) x${item.quantity} — $${(
          item.price * item.quantity
        ).toFixed(2)}`
    );

    const message = [
      `¡Hola! 🌿🥥 Me gustaría realizar el siguiente pedido en *${BRAND_INFO.name} (${BRAND_INFO.subBrand})*:`,
      "",
      ...lines,
      "",
      `*Total del Pedido: $${totalPrice.toFixed(2)} USD*`,
      "",
      "¿Me pueden confirmar disponibilidad y datos de envío? ¡Muchas gracias!",
    ].join("\n");

    return `https://wa.me/${
      BRAND_INFO.whatsappNumber
    }?text=${encodeURIComponent(message)}`;
  };

  const handleToggleDrawer = () => {
    const next = !isDrawerOpen;
    setIsDrawerOpen(next);
    if (!next && onCloseCartDrawer) {
      onCloseCartDrawer();
    }
  };

  return (
    <AnimatePresence>
      {totalItems > 0 || isCartDrawerOpen ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3.5 inset-x-0 z-50 mx-auto w-full max-w-3xl px-3.5 sm:px-6 pointer-events-none"
        >
          <div className="pointer-events-auto rounded-3xl bg-[#1E140E]/95 backdrop-blur-xl text-[#FBF7F2] border border-[#C98A22]/50 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Ceremonia-Style Benefit Unlock Bar */}
            <div className="bg-[#1B1C20] px-4 py-2 border-b border-white/10">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#E5D5C3]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F2B84B]" />
                  {totalPrice >= freeShippingThreshold
                    ? "¡Felicidades! Desbloqueaste Asesoría Capilar VIP + Despacho Prioritario"
                    : `Agrega $${(freeShippingThreshold - totalPrice).toFixed(
                        2
                      )} más para desbloquear Despacho Prioritario`}
                </span>
                <span className="font-bold text-[#F2B84B]">
                  {progressPercent}%
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#B83B24] to-[#F2B84B] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Expandable Cart Items List */}
            <AnimatePresence initial={false}>
              {isDrawerOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="border-b border-white/10 px-4 pt-3.5 pb-3 max-h-64 overflow-y-auto space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#F2B84B] font-bold uppercase tracking-wider pb-1">
                    <span>Tu Bolsa Delicia E Coco ({totalItems})</span>
                    <div className="flex items-center gap-3">
                      {totalItems > 0 ? (
                        <button
                          type="button"
                          onClick={onClear}
                          className="inline-flex items-center gap-1 text-rose-300 hover:text-rose-200 text-[11px] font-medium cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Vaciar bolsa
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => {
                          setIsDrawerOpen(false);
                          onCloseCartDrawer?.();
                        }}
                        aria-label="Cerrar detalle de bolsa"
                        className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {totalItems === 0 ? (
                    <div className="py-6 text-center text-xs text-[#E5D5C3]">
                      Tu bolsa está vacía. Toca cualquier Kit o producto para
                      añadirlo a tu ritual.
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 border border-white/10 px-3 py-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-xl object-cover border border-white/15 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-serif font-bold text-sm text-white truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#D4BEA7] truncate">
                              {item.subtitle} • ${item.price.toFixed(2)} c/u
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-bold text-[#F2B84B] mr-1">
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
                            className="w-6 h-6 rounded-full bg-[#F2B84B] hover:bg-[#F9D47E] text-[#1E140E] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3 stroke-[2.5]" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Main Sticky Checkout Bar Row */}
            <div className="p-3 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
                <button
                  type="button"
                  onClick={handleToggleDrawer}
                  className="flex items-center gap-3 text-left group cursor-pointer"
                >
                  <div className="relative w-10 h-10 rounded-2xl bg-[#B83B24] flex items-center justify-center text-white shrink-0 shadow">
                    <ShoppingBag className="w-5 h-5" />
                    <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#F2B84B] text-[#1E140E] font-sans font-extrabold text-[11px] flex items-center justify-center shadow">
                      {totalItems}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#F2B84B] font-bold">
                        Bolsa de Compras
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-[#E5D5C3] group-hover:text-white underline underline-offset-2">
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
                    <p className="text-xs sm:text-sm text-[#FBF7F2] font-medium truncate">
                      {totalItems}{" "}
                      {totalItems === 1 ? "producto" : "productos"} ·{" "}
                      <strong className="font-sans text-sm sm:text-base font-extrabold text-[#F2B84B]">
                        ${totalPrice.toFixed(2)} USD
                      </strong>
                    </p>
                  </div>
                </button>

                {totalItems > 0 ? (
                  <button
                    type="button"
                    onClick={onClear}
                    className="sm:hidden text-xs text-[#E5D5C3] hover:text-white px-2.5 py-1 rounded-lg border border-white/15 cursor-pointer"
                  >
                    Vaciar
                  </button>
                ) : null}
              </div>

              {/* Right Actions */}
              {totalItems > 0 ? (
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={onClear}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 hover:border-white/40 bg-white/5 text-[#E5D5C3] hover:text-white text-xs font-semibold px-3.5 py-2.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#F2B84B] hover:bg-[#F9D47E] text-[#1E140E] font-sans font-extrabold text-xs sm:text-sm px-6 py-3 shadow-lg transition-all duration-200 hover:scale-[1.02]"
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                    <span>Finalizar Pedido en WhatsApp</span>
                    <span className="rounded-full bg-[#1E140E]/15 px-2 py-0.5 text-xs font-extrabold">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
