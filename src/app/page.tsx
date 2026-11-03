"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  MessageCircle,
  Music2,
  Sparkles,
} from "lucide-react";
import { BRAND_INFO, catalogLines } from "@/data/catalogLines";
import { KitOption } from "@/types/catalog";
import { BotanicalCornerLeaves } from "@/components/BotanicalCornerLeaves";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ActionPillButton } from "@/components/ActionPillButton";
import { IngredientTabs } from "@/components/IngredientTabs";
import { CatalogCard } from "@/components/CatalogCard";
import { StickyOrderBar } from "@/components/StickyOrderBar";
import { BrandStoryDialog } from "@/components/BrandStoryDialog";

export default function HomePage() {
  const [isCatalogOpen, setIsCatalogOpen] = useState<boolean>(false);
  const [activeLineId, setActiveLineId] = useState<string>(catalogLines[0].id);

  // Mapa de kit elegido por cada línea (por defecto Producto 1 - 500ML)
  const [selectedKitsByLine, setSelectedKitsByLine] = useState<
    Record<string, KitOption>
  >(() =>
    Object.fromEntries(catalogLines.map((line) => [line.id, line.kits[0]]))
  );

  const catalogSectionRef = useRef<HTMLElement | null>(null);
  const storyDialogRef = useRef<HTMLDialogElement | null>(null);

  const activeLine =
    catalogLines.find((line) => line.id === activeLineId) ?? catalogLines[0];
  const activeKit =
    selectedKitsByLine[activeLine.id] ?? activeLine.kits[0];

  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  const handleToggleCatalog = () => {
    const nextState = !isCatalogOpen;
    setIsCatalogOpen(nextState);
    if (nextState) {
      setTimeout(() => {
        catalogSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 120);
    }
  };

  const handleOpenCatalogFromDialog = () => {
    setIsCatalogOpen(true);
    setTimeout(() => {
      catalogSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  const handleSelectKit = (kit: KitOption) => {
    setSelectedKitsByLine((prev) => ({
      ...prev,
      [activeLine.id]: kit,
    }));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0D0A08] text-[#F4E9DF] flex flex-col items-center justify-start overflow-x-hidden pb-28">
      {/* Warm Central Radial Glow & Luxury Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(120, 68, 28, 0.24) 0%, rgba(58, 34, 16, 0.12) 42%, rgba(13, 10, 8, 0.98) 78%)",
        }}
      />

      {/* Subtle Floating Botanical Leaves in Upper Corners */}
      <BotanicalCornerLeaves />

      {/* Main Mobile-First Luxury Container */}
      <main className="relative z-20 w-full max-w-[480px] px-3.5 sm:px-6 pt-4">
        {/* 1. Profile Header */}
        <ProfileHeader />

        {/* 2. Stacked Action Pill Cards */}
        <nav
          aria-label="Enlaces principales de HATOR"
          className="mt-3 flex flex-col gap-3.5"
        >
          {/* Pill 1: WhatsApp */}
          <ActionPillButton
            title="WhatsApp"
            subtitle="¡Contáctanos!"
            href={directWhatsappUrl}
            delay={0.28}
            icon={<MessageCircle className="w-5 h-5" />}
            rightIndicator={<ExternalLink className="w-4 h-4 opacity-70" />}
          />

          {/* Pill 2: TikTok */}
          <ActionPillButton
            title="TikTok"
            subtitle="¡Síguenos!"
            href={BRAND_INFO.tiktokUrl}
            delay={0.34}
            icon={<Music2 className="w-5 h-5" />}
            rightIndicator={<ExternalLink className="w-4 h-4 opacity-70" />}
          />

          {/* Pill 3: Página Web / Historia & Beneficios (Native Modal Dialog) */}
          <ActionPillButton
            title="Página web"
            subtitle="¡Información!"
            onClick={() => storyDialogRef.current?.showModal()}
            delay={0.4}
            icon={<Globe className="w-5 h-5" />}
            rightIndicator={<Sparkles className="w-4 h-4 opacity-80" />}
          />

          {/* Pill 4: Catálogo Editorial Interactivo */}
          <ActionPillButton
            title="Catálogo"
            subtitle="¡Info Precios!"
            onClick={handleToggleCatalog}
            isActive={isCatalogOpen}
            delay={0.46}
            icon={<BookOpen className="w-5 h-5" />}
            rightIndicator={
              isCatalogOpen ? (
                <ChevronUp className="w-5 h-5 text-amber-300" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )
            }
          />
        </nav>

        {/* 3. Interactive Editorial Catalog Section */}
        <AnimatePresence initial={false}>
          {isCatalogOpen ? (
            <motion.section
              ref={catalogSectionRef}
              key="catalog-section"
              initial={{ opacity: 0, height: 0, y: 16 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Catálogo Interactivo de Productos"
              className="mt-7 overflow-hidden"
            >
              {/* Section Header */}
              <div className="flex items-center justify-between gap-2 mb-3 px-1">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-amber-300/80 font-semibold">
                    Colección Botánica
                  </span>
                  <h2 className="font-serif text-2xl text-white font-semibold">
                    Catálogo & Precios
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCatalogOpen(false)}
                  className="text-xs text-[#D5C0AA] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Ocultar
                </button>
              </div>

              {/* Horizontal Pill Selector ("🌰 Almendra", "🥥 Coco", "🌿 Romero", "✨ Argán") */}
              <IngredientTabs
                lines={catalogLines}
                activeLineId={activeLine.id}
                onSelectLine={(lineId) => setActiveLineId(lineId)}
              />

              {/* Smooth Animated Transition Between Ingredient Lines */}
              <div className="pb-4">
                <AnimatePresence mode="wait">
                  <CatalogCard
                    key={activeLine.id}
                    line={activeLine}
                    selectedKit={activeKit}
                    onSelectKit={handleSelectKit}
                  />
                </AnimatePresence>
              </div>
            </motion.section>
          ) : null}
        </AnimatePresence>

        {/* Minimalist Luxury Footer */}
        <footer className="mt-10 pt-6 border-t border-[#3A2210]/60 text-center text-xs text-[#D5C0AA]/60 space-y-1">
          <p className="font-serif tracking-[0.2em] uppercase text-[#F4E9DF]/80">
            {BRAND_INFO.name} • Delicia E Coco
          </p>
          <p>Cosmética Capilar Natural • Envíos Nacionales</p>
        </footer>
      </main>

      {/* Sticky Bottom Order Summary Bar (Dark Glassmorphism) */}
      <StickyOrderBar
        visible={isCatalogOpen}
        selectedOrder={{ line: activeLine, kit: activeKit }}
      />

      {/* Brand Story & Benefits Native Dialog */}
      <BrandStoryDialog
        dialogRef={storyDialogRef}
        onOpenCatalog={handleOpenCatalogFromDialog}
      />
    </div>
  );
}
