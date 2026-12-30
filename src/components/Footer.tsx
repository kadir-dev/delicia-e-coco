"use client";

import Image from "next/image";
import { Instagram, MessageCircle, Music2 } from "lucide-react";
import { BRAND_INFO } from "@/data/brandData";

const QUICK_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Fórmula Botánica", href: "#formula" },
  { label: "Presentaciones", href: "#presentaciones" },
  { label: "Ritual Diario", href: "#ritual" },
  { label: "Nuestra Historia", href: "#historia" },
] as const;

export function Footer() {
  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  return (
    <footer className="bg-ink text-cream border-t border-cream/10 pt-14 pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-3.5">
              <span className="relative w-14 h-14 shrink-0">
                <Image
                  src={BRAND_INFO.logoUrl}
                  alt={`Logo ${BRAND_INFO.name}`}
                  fill
                  quality={90}
                  sizes="56px"
                  className="object-contain"
                />
              </span>
              <span>
                <span className="block font-serif text-2xl font-semibold tracking-[0.14em] text-cream leading-none">
                  {BRAND_INFO.name}
                </span>
                <span className="block mt-1 text-[11px] uppercase tracking-[0.2em] text-amber">
                  {BRAND_INFO.slogan} • {BRAND_INFO.biblicalVerse}
                </span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-cream/75 leading-relaxed max-w-sm">
              Cosmética capilar natural elaborada en Panamá con ingredientes
              botánicos reales. {BRAND_INFO.usageNotice}.
            </p>
          </div>

          {/* Quick One-Page Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-amber mb-3.5">
              Navegación
            </p>
            <ul className="space-y-2 text-sm text-cream/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-amber transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social Channels */}
          <div className="md:col-span-4 space-y-3.5">
            <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-amber">
              Pedidos y Comunidad
            </p>
            <p className="text-xs sm:text-sm text-cream/75">
              Atención directa para asesoría capilar y coordinación de envíos en
              todo Panamá.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-botanical hover:bg-[#17552C] text-white px-4 py-2.5 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {BRAND_INFO.whatsappDisplayNumber}</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BRAND_INFO.instagramHandle}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-soft hover:bg-cream/15 border border-cream/15 text-cream px-3.5 py-2.5 text-xs font-medium transition-colors"
              >
                <Instagram className="w-4 h-4 text-amber" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>

              <a
                href={BRAND_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${BRAND_INFO.tiktokHandle}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink-soft hover:bg-cream/15 border border-cream/15 text-cream px-3.5 py-2.5 text-xs font-medium transition-colors"
              >
                <Music2 className="w-4 h-4 text-amber" />
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/60">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name} •{" "}
            {BRAND_INFO.subtitle}. Todos los derechos reservados.
          </p>
          <p>
            {BRAND_INFO.slogan} • {BRAND_INFO.biblicalVerse}
          </p>
        </div>
      </div>
    </footer>
  );
}
