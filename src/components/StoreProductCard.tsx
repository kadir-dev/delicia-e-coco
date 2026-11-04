"use client";

import { useRef, useEffect, useId } from "react";
import {
  Check,
  Plus,
  Minus,
  ZoomIn,
  X,
  ShoppingBag,
  Star,
} from "lucide-react";
import { StoreProduct } from "@/types/catalog";

interface StoreProductCardProps {
  product: StoreProduct;
  quantity: number;
  onAdd: (product: StoreProduct) => void;
  onRemove: (productId: string) => void;
}

const BADGE_STYLES: Record<string, string> = {
  "Best Seller": "bg-[#B83B24] text-white",
  "Más Popular": "bg-[#1E140E] text-[#F2B84B]",
  "Tamaño Familiar": "bg-[#1E6B38] text-white",
  "Set Completo": "bg-[#5A4232] text-[#FBF7F2]",
  Nuevo: "bg-[#C98A22] text-[#1E140E]",
  Exclusivo: "bg-[#1B1C20] text-[#F2B84B] border border-[#F2B84B]/40",
};

export function StoreProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: StoreProductCardProps) {
  const quickViewDialogRef = useRef<HTMLDialogElement | null>(null);
  const dialogTitleId = useId();
  const isSelected = quantity > 0;

  // Modern Web Guidance (`light-dismiss-a-dialog` & `dialog`):
  // Fallback for browsers without native `closedby="any"` support
  useEffect(() => {
    const dialog = quickViewDialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;

        if (isDialogContent) return;
        dialog.close();
      };

      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  return (
    <>
      <article
        className={`group relative flex flex-col justify-between rounded-3xl bg-white text-[#1E140E] overflow-hidden transition-all duration-300 ${
          isSelected
            ? "ring-2 ring-[#B83B24] shadow-[0_20px_45px_-12px_rgba(184,59,36,0.25)] -translate-y-1"
            : "border border-[#E5D5C3] shadow-[0_10px_30px_-12px_rgba(30,20,14,0.08)] hover:-translate-y-1 hover:shadow-[0_22px_45px_-14px_rgba(30,20,14,0.16)]"
        }`}
      >
        <div>
          {/* 1:1 Studio Product Image Container (Ceremonia Aesthetic) */}
          <div className="relative aspect-square w-full bg-[#F3EAE0] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              width={500}
              height={500}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Top Left: Quantity Selected Indicator */}
            {isSelected ? (
              <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#1E140E] text-[#F2B84B] px-3 py-1 text-xs font-bold shadow-md">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>{quantity} en bolsa</span>
              </div>
            ) : null}

            {/* Top Right: Ceremonia Editorial Badge */}
            {product.badge ? (
              <span
                className={`absolute top-3.5 right-3.5 z-20 rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase shadow-sm ${
                  BADGE_STYLES[product.badge] ?? "bg-[#1E140E] text-white"
                }`}
              >
                {product.badge}
              </span>
            ) : null}

            {/* Bottom Left: Quick View / Zoom Modal Trigger */}
            <button
              type="button"
              onClick={() => quickViewDialogRef.current?.showModal()}
              aria-label={`Vista rápida de ${product.name}`}
              className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#FBF7F2]/90 hover:bg-[#1E140E] text-[#1E140E] hover:text-[#FBF7F2] px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md shadow-sm transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Vista Rápida</span>
            </button>

            {/* Bottom Right: Price Tag Pill */}
            <div className="absolute bottom-3 right-3 z-20 rounded-full bg-[#FBF7F2]/95 backdrop-blur-md px-3.5 py-1 border border-[#E5D5C3] shadow-sm flex items-baseline gap-1.5">
              {product.compareAtPrice ? (
                <span className="text-[11px] text-[#85654E] line-through">
                  ${product.compareAtPrice}
                </span>
              ) : null}
              <span className="font-sans font-extrabold text-sm sm:text-base text-[#1E140E]">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Product Details Body */}
          <div className="p-4 sm:p-5 pb-3">
            {/* Star Rating & Reviews Row (Ceremonia Social Proof) */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1 text-[#C98A22]">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 font-bold text-[#1E140E]">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[#85654E]">
                  ({product.reviewsCount})
                </span>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B83B24]">
                {product.emoji} {product.ingredientLine}
              </span>
            </div>

            {/* Product Title */}
            <h3 className="mt-2 font-serif font-bold text-xl sm:text-2xl leading-snug text-[#1E140E]">
              {product.name}
            </h3>

            {/* Subtitle & Ideal For */}
            <p className="text-xs font-semibold text-[#5A4232] mt-0.5">
              {product.subtitle}
            </p>
            <p className="mt-1.5 inline-block rounded-lg bg-[#F5ECE1] px-2.5 py-1 text-[11px] font-medium text-[#5A4232]">
              <strong className="text-[#1E140E]">Ideal para:</strong>{" "}
              {product.idealFor}
            </p>

            {/* Included Ritual Items */}
            <ul className="mt-3 space-y-1 text-xs text-[#5A4232] border-t border-[#F3EAE0] pt-2.5">
              {product.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#B83B24] font-bold">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ceremonia-Style Full-Width Add-to-Bag Button / Stepper */}
        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2">
          {isSelected ? (
            <div className="flex items-center justify-between gap-2 rounded-full bg-[#1E140E] text-[#FBF7F2] px-4 py-2.5 shadow-md">
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-wider text-[#F2B84B] font-bold">
                  En tu bolsa ({quantity})
                </span>
                <span className="text-xs font-bold text-white">
                  Subtotal: ${(product.price * quantity).toFixed(2)} USD
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`Quitar una unidad de ${product.name}`}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[1.25rem] text-center font-bold text-sm text-[#F2B84B]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`Añadir otra unidad de ${product.name}`}
                  className="w-8 h-8 rounded-full bg-[#F2B84B] hover:bg-[#F9D47E] text-[#1E140E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAdd(product)}
              className="w-full flex items-center justify-between rounded-full bg-[#F3EAE0] hover:bg-[#1E140E] text-[#1E140E] hover:text-[#FBF7F2] border border-[#D4BEA7] hover:border-[#1E140E] px-5 py-3 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer group/btn"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#B83B24] group-hover/btn:text-[#F2B84B] transition-colors" />
                <span>Añadir a la Bolsa</span>
              </span>
              <span className="font-extrabold">
                ${product.price.toFixed(2)} USD
              </span>
            </button>
          )}
        </div>
      </article>

      {/* Native Modal Dialog for Quick-View (Modern Web Guidance `dialog` & `light-dismiss-a-dialog`) */}
      <dialog
        ref={quickViewDialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[92vw] max-w-xl rounded-3xl bg-[#FBF7F2] text-[#1E140E] border border-[#D4BEA7] p-0 shadow-2xl open:block"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 overflow-hidden">
          <div className="bg-[#F3EAE0] aspect-square sm:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              fetchPriority="low"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#B83B24]">
                  {product.emoji} {product.ingredientLine}
                </span>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Cerrar vista rápida"
                    className="w-8 h-8 rounded-full bg-[#F3EAE0] hover:bg-[#E5D5C3] text-[#1E140E] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </form>
              </div>

              <h3
                id={dialogTitleId}
                className="mt-1 font-serif font-bold text-2xl text-[#1E140E]"
              >
                {product.name}
              </h3>

              <p className="mt-1 text-lg font-extrabold text-[#B83B24]">
                ${product.price.toFixed(2)} USD
              </p>

              <p className="mt-2 text-xs text-[#5A4232] leading-relaxed">
                {product.description}
              </p>

              <ul className="mt-3 space-y-1 text-xs text-[#1E140E] bg-[#F3EAE0] rounded-2xl p-3">
                {product.items.map((it, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#B83B24] font-bold">✦</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                onAdd(product);
                quickViewDialogRef.current?.close();
              }}
              className="mt-5 w-full rounded-full bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] font-bold text-xs sm:text-sm py-3.5 px-5 transition-colors cursor-pointer shadow-lg"
            >
              + Añadir a la Bolsa — ${product.price.toFixed(2)} USD
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
