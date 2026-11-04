"use client";

import { useState } from "react";
import {
  ShoppingBag,
  Sparkles,
  Menu,
  X,
  MessageCircle,
  Instagram,
  Music2,
} from "lucide-react";
import { BRAND_INFO } from "@/data/catalogLines";

interface NavbarCeremoniaProps {
  totalCartItems: number;
  onOpenCartDrawer: () => void;
  onOpenStoryModal: () => void;
}

export function NavbarCeremonia({
  totalCartItems,
  onOpenCartDrawer,
  onOpenStoryModal,
}: NavbarCeremoniaProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  const navLinks = [
    { label: "Comprar Todo", href: "#coleccion" },
    { label: "Líneas Botánicas", href: "#lineas-botanicas" },
    { label: "Test Capilar", href: "#test-capilar", highlight: true },
    { label: "El Ritual", href: "#el-ritual" },
    { label: "Nuestra Historia", href: "#nuestra-historia" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Ceremonia-Style Top Announcement Bar */}
      <div className="bg-[#1B1C20] text-[#FBF7F2] px-4 py-2 text-center border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium">
          <span className="text-[#F2B84B] hidden sm:inline">✦</span>
          <span>
            Cosmética Natural Prensada en Frío •{" "}
            <strong className="text-[#F2B84B] font-semibold">
              Kits 500ML ($30) & 900ML ($40)
            </strong>{" "}
            • Envíos a Todo el País
          </span>
          <a
            href="#test-capilar"
            className="hidden md:inline-flex items-center gap-1 underline underline-offset-4 text-[#F2B84B] hover:text-white font-semibold ml-2 transition-colors"
          >
            Hacer Test Capilar →
          </a>
        </div>
      </div>

      {/* 2. Main Editorial Navigation Bar */}
      <div className="bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E5D5C3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Button + Desktop Navigation Links */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 -ml-2 rounded-full text-[#1E140E] hover:bg-[#F3EAE0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#1E140E]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={
                    link.highlight
                      ? "inline-flex items-center gap-1.5 rounded-full bg-[#F3EAE0] hover:bg-[#E5D5C3] text-[#8F2A17] px-3.5 py-1.5 font-semibold transition-colors"
                      : "hover:text-[#B83B24] transition-colors tracking-wide"
                  }
                >
                  {link.highlight ? (
                    <Sparkles className="w-3.5 h-3.5 text-[#B83B24]" />
                  ) : null}
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Client's Official Brand Identity (Emblem HD + Typography) */}
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 sm:gap-3 text-center focus-visible:outline-none"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-[#1B1C20] border-2 border-[#C98A22]/60 shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src={BRAND_INFO.emblemHdUrl}
                alt={BRAND_INFO.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <span className="block font-serif text-lg sm:text-2xl font-bold tracking-[0.12em] text-[#1E140E] leading-none">
                {BRAND_INFO.name}
              </span>
              <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#85654E] font-semibold mt-0.5">
                Cosmética Natural • {BRAND_INFO.slogan}
              </span>
            </div>
          </a>

          {/* Right: Quick Actions & Shopping Bag */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenStoryModal}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D4BEA7] hover:border-[#1E140E] bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#1E140E] transition-colors cursor-pointer"
            >
              <span>Manifiesto</span>
            </button>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Asesoría por WhatsApp al ${BRAND_INFO.whatsappDisplayNumber}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1E6B38]/10 hover:bg-[#1E6B38]/20 text-[#144926] border border-[#1E6B38]/25 px-3 py-2 text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden md:inline">WhatsApp {BRAND_INFO.whatsappDisplayNumber}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCartDrawer}
              aria-label={`Ver bolsa de compras (${totalCartItems} productos)`}
              className="relative inline-flex items-center gap-2 rounded-full bg-[#1E140E] hover:bg-[#B83B24] text-[#FBF7F2] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#F2B84B] text-[#1E140E] text-[11px] font-extrabold">
                {totalCartItems}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen ? (
          <div className="lg:hidden border-t border-[#E5D5C3] bg-[#FBF7F2] px-4 pt-3 pb-5 space-y-3 shadow-xl">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-[#1E140E] hover:bg-[#F3EAE0]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#85654E]">→</span>
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5D5C3] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EAE0] px-3 py-1.5 text-xs font-semibold text-[#1E140E]"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram
                </a>
                <a
                  href={BRAND_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EAE0] px-3 py-1.5 text-xs font-semibold text-[#1E140E]"
                >
                  <Music2 className="w-3.5 h-3.5" />
                  TikTok
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStoryModal();
                }}
                className="text-xs font-semibold underline text-[#B83B24]"
              >
                Ver Logo & Historia
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
