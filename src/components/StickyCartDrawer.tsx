"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { CartItem } from "@/types/brand";

interface StickyCartDrawerProps {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isHydrated: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  buildWhatsAppOrderUrl: (customerNote?: string) => string;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function StickyCartDrawer({
  items,
  totalItems,
  subtotal,
  isHydrated,
  isOpen,
  onOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  buildWhatsAppOrderUrl,
}: StickyCartDrawerProps) {
  const [customerNote, setCustomerNote] = useState("");

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const showFloatingBar = isHydrated && totalItems > 0 && !isOpen;
  const whatsappUrl = buildWhatsAppOrderUrl(customerNote);

  return (
    <>
      {/* 1. Floating Sticky Bottom Order Summary Bar */}
      <AnimatePresence>
        {showFloatingBar ? (
          <motion.div
            role="region"
            aria-label="Resumen rápido de tu pedido"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="fixed bottom-4 inset-x-0 z-40 mx-auto max-w-2xl px-4 pointer-events-none"
          >
            <div className="pointer-events-auto rounded-full bg-ink/95 backdrop-blur-xl text-cream border border-amber/35 shadow-[0_22px_55px_rgba(0,0,0,0.45)] px-3 py-2 sm:px-5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpen}
                className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0 cursor-pointer group"
              >
                <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] sm:min-w-[20px] sm:h-5 px-1 rounded-full bg-amber text-ink text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center tabular-nums">
                    {totalItems}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-amber font-bold whitespace-nowrap">
                    {totalItems}{" "}
                    {totalItems === 1 ? "artículo" : "artículos"}
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-white whitespace-nowrap tabular-nums">
                    ${subtotal.toFixed(2)} USD
                  </span>
                </span>
              </button>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onOpen}
                  className="rounded-full border border-cream/20 hover:border-cream/40 bg-ink-soft text-cream px-3 py-2 sm:px-3.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                >
                  Ver pedido
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-botanical hover:bg-[#17552C] text-white px-3.5 py-2 sm:px-4 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Pedir por WhatsApp</span>
                  <span className="sm:hidden">Pedir</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 2. Slide-Over Drawer (Desktop) / Bottom Sheet (Mobile) */}
      <AnimatePresence>
        {isOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Bolsa de pedido DELICIA E COCO"
            className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={onClose}
              className="fixed inset-0 bg-ink/65 backdrop-blur-sm"
            />

            {/* Drawer / Sheet Panel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="relative z-10 w-full md:max-w-md max-h-[88vh] md:max-h-none md:h-full rounded-t-3xl md:rounded-none md:rounded-l-3xl bg-cream text-espresso border-t md:border-t-0 md:border-l border-espresso/15 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="px-5 py-4 sm:px-6 border-b border-espresso/10 flex items-center justify-between gap-3 bg-cream">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-espresso">
                    Tu Pedido
                  </h2>
                  <p className="text-xs text-espresso-muted">
                    {isHydrated ? totalItems : 0}{" "}
                    {totalItems === 1 ? "producto" : "productos"} en tu bolsa
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {items.length > 0 ? (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-terracotta hover:bg-terracotta/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Vaciar</span>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar bolsa de pedido"
                    className="w-9 h-9 rounded-full bg-cream-warm hover:bg-ink hover:text-cream text-espresso flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Body: Items List */}
              <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 space-y-3.5">
                {items.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="w-14 h-14 mx-auto rounded-full bg-cream-warm border border-espresso/10 flex items-center justify-center text-espresso-light">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <p className="font-serif text-xl font-medium text-espresso">
                      Tu bolsa está vacía
                    </p>
                    <p className="text-xs text-espresso-muted max-w-xs mx-auto">
                      Explora nuestras presentaciones del Tónico Capilar
                      Fortalecedor y añádelas aquí para enviar tu pedido por
                      WhatsApp.
                    </p>
                    <a
                      href="#presentaciones"
                      onClick={onClose}
                      className="inline-flex items-center justify-center rounded-full bg-ink hover:bg-terracotta text-cream px-5 py-2.5 text-xs font-semibold transition-colors"
                    >
                      Ver presentaciones
                    </a>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3.5 rounded-2xl bg-white border border-espresso/10 p-3 shadow-sm"
                    >
                      <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-cream-warm shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          quality={90}
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-serif text-base font-semibold text-espresso leading-snug">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Eliminar ${item.name}`}
                            className="text-espresso-light hover:text-terracotta p-1 transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-[11px] text-espresso-muted mt-0.5 tabular-nums">
                          ${item.price.toFixed(2)} USD c/u
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 rounded-full bg-cream-warm border border-espresso/10 px-2 py-1">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label={`Disminuir cantidad de ${item.name}`}
                              className="w-6 h-6 rounded-full bg-white hover:bg-ink hover:text-cream text-espresso flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[18px] text-center text-xs font-bold text-espresso tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label={`Aumentar cantidad de ${item.name}`}
                              className="w-6 h-6 rounded-full bg-ink hover:bg-terracotta text-cream flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-extrabold text-espresso tabular-nums">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer: Optional Delivery Note + WhatsApp Checkout */}
              {items.length > 0 ? (
                <div className="px-5 py-4 sm:px-6 border-t border-espresso/10 bg-cream-warm/80 space-y-3.5">
                  <div>
                    <label
                      htmlFor="deliz-customer-note"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso-muted mb-1.5"
                    >
                      Tu nombre o zona de entrega en Panamá (opcional)
                    </label>
                    <input
                      id="deliz-customer-note"
                      type="text"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="Ej: María — San Francisco, Ciudad de Panamá"
                      maxLength={140}
                      className="w-full rounded-xl bg-white border border-espresso/15 px-3.5 py-2.5 text-xs sm:text-sm text-espresso placeholder:text-espresso-light focus:outline-none focus:ring-2 focus:ring-terracotta/40 focus:border-terracotta"
                    />
                  </div>

                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-espresso-muted font-medium">
                      Total estimado
                    </span>
                    <span className="font-sans text-xl font-extrabold text-espresso tabular-nums">
                      ${subtotal.toFixed(2)} USD
                    </span>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-botanical hover:bg-[#17552C] text-white font-bold text-sm py-3.5 px-6 shadow-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Finalizar Pedido por WhatsApp</span>
                  </a>

                  <p className="text-[11px] text-center text-espresso-light">
                    Coordinaremos pago y envío directamente contigo por WhatsApp.
                  </p>
                </div>
              ) : null}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
