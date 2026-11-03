"use client";

import { useState, useEffect } from "react";
import { Check, Plus, Minus, ZoomIn, X, ShoppingBag } from "lucide-react";
import { StoreProduct } from "@/types/catalog";

interface StoreProductCardProps {
  product: StoreProduct;
  quantity: number;
  onAdd: (product: StoreProduct) => void;
  onRemove: (productId: string) => void;
}

const BADGE_STYLES: Record<string, string> = {
  "Más Popular": "bg-[#3A2210] text-amber-200 border border-amber-400/40",
  "Tamaño Familiar": "bg-[#6B4423] text-[#F4E9DF] border border-amber-300/30",
  "Best Seller": "bg-amber-700 text-white border border-amber-300/40",
  "Set Completo": "bg-[#2C4629] text-emerald-100 border border-emerald-400/30",
  Nuevo: "bg-amber-600 text-white border border-amber-200/40",
  Exclusivo: "bg-[#1A110B] text-amber-300 border border-amber-500/40",
};

export function StoreProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: StoreProductCardProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const isSelected = quantity > 0;

  useEffect(() => {
    if (!isZoomed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomed]);

  return (
    <>
      <article
        onClick={() => onAdd(product)}
        role="button"
        tabIndex={0}
        aria-label={`${product.name} - $${product.price}. ${
          isSelected
            ? `${quantity} en tu selección. Toca para añadir otro.`
            : "Toca para añadir a tu pedido."
        }`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onAdd(product);
          }
        }}
        className={`group relative flex flex-col justify-between rounded-3xl bg-[#F4E9DF] text-[#23170E] overflow-hidden transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          isSelected
            ? "ring-2 ring-amber-500 shadow-[0_20px_45px_-12px_rgba(217,119,6,0.4)] -translate-y-1"
            : "border border-[#E6D7C8] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.7)] hover:-translate-y-1 hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)]"
        }`}
      >
        {/* Top Visual Showcase */}
        <div>
          <div className="relative h-44 sm:h-48 w-full bg-[#E8D8C8] overflow-hidden flex items-center justify-center">
            {/* Subtle Ingredient Banner Background */}
            {product.bannerImage ? (
              <img
                src={product.bannerImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                fetchPriority="low"
                className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105 group-hover:scale-110 transition-transform duration-700"
              />
            ) : null}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#F4E9DF]"
            />

            {/* Decorative Sand Circle + Product Bottle Cutout */}
            <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#E2CFC0] border border-[#D4BEA9] shadow-inner flex items-center justify-center p-2 mt-2">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                fetchPriority="low"
                className="w-full h-full object-contain drop-shadow-[0_10px_14px_rgba(35,23,14,0.35)] transition-transform duration-500 group-hover:scale-108"
              />
            </div>

            {/* Selected Checkmark & Quantity Badge (Top Left) */}
            <div
              className={`absolute top-3 left-3 z-20 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold shadow-md transition-all duration-200 ${
                isSelected
                  ? "bg-[#3A2210] text-amber-300 border border-amber-400/50 scale-100 opacity-100"
                  : "bg-white/80 text-[#3A2210] scale-75 opacity-0 pointer-events-none"
              }`}
              aria-hidden={!isSelected}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>{quantity}</span>
            </div>

            {/* Luxury Badge (Top Right) */}
            {product.badge ? (
              <span
                className={`absolute top-3 right-3 z-20 rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase shadow-sm ${
                  BADGE_STYLES[product.badge] ??
                  "bg-[#3A2210] text-amber-100"
                }`}
              >
                {product.badge}
              </span>
            ) : null}

            {/* Zoom / Lightbox Trigger Button (Bottom Left) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(true);
              }}
              aria-label={`Ver imagen ampliada de ${product.name}`}
              title="Ampliar imagen"
              className="absolute bottom-2.5 left-3 z-20 w-8 h-8 rounded-full bg-[#23170E]/75 hover:bg-[#23170E] text-[#F4E9DF] flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {/* Floating Price Bubble (Bottom Right of Image Header) */}
            <div
              className={`absolute bottom-2 right-3 z-20 rounded-full px-3 py-1 font-sans font-extrabold text-sm sm:text-base shadow-md transition-all ${
                isSelected
                  ? "bg-[#3A2210] text-amber-300 ring-2 ring-amber-400/50"
                  : "bg-white text-[#23170E]"
              }`}
            >
              ${product.price.toFixed(2)}
            </div>
          </div>

          {/* Product Details Body */}
          <div className="p-3.5 sm:p-4 pb-2">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5828]">
              <span>{product.emoji}</span>
              <span>Línea {product.ingredientLine}</span>
              <span>•</span>
              <span>{product.category}</span>
            </div>

            <h3 className="mt-1 font-serif font-bold text-lg sm:text-xl leading-snug text-[#1A110B]">
              {product.name}
            </h3>

            <p className="text-xs font-semibold text-[#5A381E] mt-0.5">
              {product.subtitle}
            </p>

            {/* Included Items List */}
            <ul className="mt-2 space-y-0.5 text-[11.5px] sm:text-xs text-[#3D291A] leading-relaxed border-t border-[#E5D5C5] pt-2">
              {product.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#8C5828] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Add / Stepper Footer (tembleques-anita pattern) */}
        <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-2 mt-1">
          {isSelected ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-2 rounded-2xl bg-[#3A2210] text-[#F4E9DF] px-3 py-2 shadow-md border border-amber-500/40"
            >
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-wider text-amber-300/90 font-semibold">
                  En tu pedido
                </span>
                <span className="text-xs font-bold text-white">
                  Subtotal: ${(product.price * quantity).toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`Quitar una unidad de ${product.name}`}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[1.25rem] text-center font-bold text-sm text-amber-300"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`Añadir otra unidad de ${product.name}`}
                  className="w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 text-[#1A110B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#EAE0D5] group-hover:bg-[#3A2210] text-[#3A2210] group-hover:text-white px-3.5 py-2.5 transition-colors duration-200 border border-[#DAC8B6]">
              <span className="text-xs font-semibold flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 opacity-80" />
                Toca para añadir
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#3A2210] group-hover:bg-amber-500 text-white group-hover:text-[#1A110B] px-2.5 py-0.5 text-xs font-bold transition-colors">
                <Plus className="w-3 h-3 stroke-[2.5]" />
                Añadir
              </span>
            </div>
          )}
        </div>
      </article>

      {/* Lightbox Modal for Zooming Product Image */}
      {isZoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista detallada de ${product.name}`}
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-[#F4E9DF] text-[#23170E] p-5 shadow-2xl border border-amber-500/40"
          >
            <button
              type="button"
              onClick={() => setIsZoomed(false)}
              aria-label="Cerrar vista ampliada"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#3A2210] text-white flex items-center justify-center hover:bg-[#23170E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-56 h-56 mx-auto rounded-full bg-[#E6D7C8] border-2 border-[#D4BEA9] flex items-center justify-center p-4 shadow-inner">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>

            <div className="mt-4 text-center">
              <span className="text-xs uppercase tracking-widest font-bold text-[#8C5828]">
                {product.emoji} Línea {product.ingredientLine}
              </span>
              <h3 className="font-serif font-bold text-2xl text-[#1A110B] mt-0.5">
                {product.name}
              </h3>
              <p className="text-sm font-medium text-[#5A381E]">
                {product.subtitle} —{" "}
                <strong className="text-[#3A2210]">
                  ${product.price.toFixed(2)}
                </strong>
              </p>

              <ul className="mt-3 text-xs text-[#2F2015] space-y-1 bg-white/60 rounded-2xl p-3 text-left">
                {product.items.map((it, idx) => (
                  <li key={idx}>• {it}</li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  onAdd(product);
                  setIsZoomed(false);
                }}
                className="mt-4 w-full rounded-full bg-[#3A2210] hover:bg-[#28160A] text-white font-semibold text-sm py-3 px-5 shadow-lg cursor-pointer"
              >
                + Añadir a mi pedido (${product.price.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
