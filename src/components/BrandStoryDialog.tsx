"use client";

import { useEffect, useId, RefObject } from "react";
import { Droplets, Leaf, ShieldCheck, Sparkles, X } from "lucide-react";
import { BRAND_INFO } from "@/data/catalogLines";

interface BrandStoryDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onOpenCatalog: () => void;
}

export function BrandStoryDialog({
  dialogRef,
  onOpenCatalog,
}: BrandStoryDialogProps) {
  const titleId = useId();

  // Modern Web Guidance (`light-dismiss-a-dialog` & `dialog`):
  // Fallback for browsers without native `closedby="any"` support
  useEffect(() => {
    const dialog = dialogRef.current;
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
  }, [dialogRef]);

  const icons = [
    <Droplets key="droplets" className="w-5 h-5 text-amber-300" />,
    <ShieldCheck key="shield" className="w-5 h-5 text-amber-300" />,
    <Leaf key="leaf" className="w-5 h-5 text-amber-300" />,
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[92vw] max-w-lg rounded-3xl bg-[#160F0A] text-[#F4E9DF] border border-amber-500/30 p-0 shadow-[0_30px_80px_rgba(0,0,0,0.9)] open:block"
    >
      <div className="relative p-6 sm:p-8">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-amber-300/90 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {BRAND_INFO.subBrand}
            </span>
            <h2
              id={titleId}
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-white"
            >
              {BRAND_INFO.storyTitle}
            </h2>
          </div>

          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Cerrar información de la marca"
              className="rounded-full p-2 bg-[#3A2210] hover:bg-[#5A381E] text-amber-200 border border-[#5A381E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Story Copy */}
        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#E6D7C8]/90">
          {BRAND_INFO.storyDescription}
        </p>

        {/* 3 Natural Pillars */}
        <div className="mt-6 space-y-3">
          {BRAND_INFO.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="flex items-start gap-3.5 rounded-2xl bg-[#261509]/85 border border-[#5A381E]/70 p-3.5"
            >
              <div className="mt-0.5 shrink-0 rounded-xl bg-[#3A2210] p-2 border border-amber-500/20">
                {icons[idx % icons.length]}
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-amber-100">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#D5C0AA] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-6 pt-4 border-t border-[#3A2210] flex flex-col sm:flex-row items-center justify-end gap-3">
          <form method="dialog" className="w-full sm:w-auto">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-full px-5 py-2.5 text-xs uppercase tracking-widest font-semibold text-[#D5C0AA] hover:text-white border border-[#5A381E] transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </form>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              onOpenCatalog();
            }}
            className="w-full sm:w-auto rounded-full px-6 py-2.5 text-xs uppercase tracking-widest font-semibold bg-amber-500/90 hover:bg-amber-400 text-[#160F0A] transition-colors cursor-pointer shadow-lg"
          >
            Explorar Catálogo y Precios
          </button>
        </div>
      </div>
    </dialog>
  );
}
