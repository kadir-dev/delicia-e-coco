"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Instagram,
  Menu,
  MessageCircle,
  Music2,
  ShoppingBag,
  X,
} from "lucide-react";
import { BRAND_INFO } from "@/data/brandData";

interface NavbarProps {
  totalItems: number;
  isHydrated: boolean;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "Beneficios", href: "#beneficios" },
  { label: "Fórmula", href: "#formula" },
  { label: "Presentaciones", href: "#presentaciones" },
  { label: "Nuestra Historia", href: "#historia" },
] as const;

export function Navbar({ totalItems, isHydrated, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  const badgeCount = isHydrated ? totalItems : 0;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Minimalist Top Announcement Bar */}
      <div className="bg-ink text-cream/90 px-4 py-2 text-center border-b border-cream/10">
        <p className="max-w-7xl mx-auto text-[11px] uppercase tracking-[0.16em] font-medium">
          🌿 Fórmula 100% Natural • Envíos en Panamá • Pedidos directos por
          WhatsApp
        </p>
      </div>

      {/* Main Sticky Navigation */}
      <div className="backdrop-blur-md bg-cream/90 border-b border-espresso/10">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Official Emblem + Wordmark */}
          <a
            href="#inicio"
            className="group flex items-center gap-2 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 rounded-full pr-1 min-w-0"
          >
            <span className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-ink border border-amber/40 overflow-hidden shrink-0 shadow-sm p-0.5 transition-transform duration-300 group-hover:scale-105">
              <span className="relative block w-full h-full">
                <Image
                  src={BRAND_INFO.logoUrl}
                  alt={`Emblema oficial ${BRAND_INFO.name}`}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 36px, 44px"
                  priority
                  className="object-contain"
                />
              </span>
            </span>
            <span className="flex flex-col text-left min-w-0">
              <span className="whitespace-nowrap font-serif text-[16px] sm:text-[22px] font-semibold tracking-[0.08em] sm:tracking-[0.14em] text-espresso leading-none">
                {BRAND_INFO.name}
              </span>
              <span className="whitespace-nowrap text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-espresso-muted font-medium mt-0.5 sm:mt-1">
                {BRAND_INFO.subtitle}
              </span>
            </span>
          </a>

          {/* Center: Desktop Anchor Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide text-espresso"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-espresso/85 hover:text-terracotta transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-terracotta after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Discreet WhatsApp + Cart Pill + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir por WhatsApp al ${BRAND_INFO.whatsappDisplayNumber}`}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-botanical hover:bg-botanical-light border border-botanical/20 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir bolsa de pedido (${badgeCount} ${
                badgeCount === 1 ? "producto" : "productos"
              })`}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-ink hover:bg-terracotta text-cream px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bolsa</span>
              <motion.span
                key={badgeCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-amber text-ink text-[11px] font-extrabold tabular-nums"
              >
                {badgeCount}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-1.5 sm:p-2 rounded-full text-espresso hover:bg-cream-warm transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Fluid Mobile Dropdown Menu */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-espresso/10 bg-cream"
            >
              <div className="px-4 pt-3 pb-5 space-y-4">
                <nav
                  aria-label="Navegación móvil"
                  className="flex flex-col space-y-1"
                >
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium text-espresso hover:bg-cream-warm transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-espresso-light">→</span>
                    </a>
                  ))}
                </nav>

                <div className="pt-3 border-t border-espresso/10 flex flex-wrap items-center gap-2">
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-botanical text-white px-4 py-2 text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp {BRAND_INFO.whatsappDisplayNumber}
                  </a>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream-warm text-espresso px-3.5 py-2 text-xs font-semibold"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </a>
                  <a
                    href={BRAND_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream-warm text-espresso px-3.5 py-2 text-xs font-semibold"
                  >
                    <Music2 className="w-3.5 h-3.5" />
                    TikTok
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
