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
    <Droplets key="droplets" className="w-5 h-5 text-[#B83B24]" />,
    <ShieldCheck key="shield" className="w-5 h-5 text-[#1E6B38]" />,
    <Leaf key="leaf" className="w-5 h-5 text-[#C98A22]" />,
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[92vw] max-w-xl rounded-3xl bg-[#FBF7F2] text-[#1E140E] border border-[#D4BEA7] p-0 shadow-2xl open:block"
    >
      <div className="relative p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_INFO.logoHdUrl}
              alt={BRAND_INFO.name}
              className="w-16 h-16 rounded-2xl object-contain bg-[#1B1C20] p-1 border border-[#C98A22]/50 shadow-md shrink-0"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#B83B24] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                {BRAND_INFO.subBrand}
              </span>
              <h2
                id={titleId}
                className="mt-0.5 font-serif text-2xl sm:text-3xl font-bold text-[#1E140E]"
              >
                {BRAND_INFO.name}
              </h2>
              <p className="text-xs font-serif italic text-[#5A4232]">
                {BRAND_INFO.biblicalQuote}
              </p>
            </div>
          </div>

          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Cerrar información de la marca"
              className="rounded-full p-2 bg-[#F3EAE0] hover:bg-[#E5D5C3] text-[#1E140E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5A4232]">
          {BRAND_INFO.storyDescription}
        </p>

        <div className="mt-5 space-y-2.5">
          {BRAND_INFO.pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="flex items-start gap-3 rounded-2xl bg-white border border-[#E5D5C3] p-3.5"
            >
              <div className="mt-0.5 shrink-0 rounded-xl bg-[#F3EAE0] p-2">
                {icons[idx % icons.length]}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1E140E]">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#5A4232] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E5D5C3] flex flex-col sm:flex-row items-center justify-end gap-3">
          <form method="dialog" className="w-full sm:w-auto">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-full px-5 py-2.5 text-xs uppercase tracking-widest font-bold text-[#5A4232] hover:text-[#1E140E] border border-[#D4BEA7] transition-colors cursor-pointer"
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
            className="w-full sm:w-auto rounded-full px-6 py-2.5 text-xs uppercase tracking-widest font-bold bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] transition-colors cursor-pointer shadow-lg"
          >
            Explorar Colección & Precios
          </button>
        </div>
      </div>
    </dialog>
  );
}
