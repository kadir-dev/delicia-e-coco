"use client";

import { useState, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Instagram,
  MessageCircle,
  Music2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  BRAND_INFO,
  STORE_CATEGORIES,
  catalogLines,
  storeProducts,
} from "@/data/catalogLines";
import {
  CartItem,
  CatalogLine,
  KitOption,
  StoreCategory,
  StoreProduct,
} from "@/types/catalog";
import { BotanicalCornerLeaves } from "@/components/BotanicalCornerLeaves";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ActionPillButton } from "@/components/ActionPillButton";
import { CatalogCard } from "@/components/CatalogCard";
import { StoreProductCard } from "@/components/StoreProductCard";
import { StickyOrderBar } from "@/components/StickyOrderBar";
import { BrandStoryDialog } from "@/components/BrandStoryDialog";

export default function HomePage() {
  const [isCatalogOpen, setIsCatalogOpen] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] =
    useState<StoreCategory>("Todos");
  const [cart, setCart] = useState<Map<string, CartItem>>(new Map());

  const catalogSectionRef = useRef<HTMLElement | null>(null);
  const storyDialogRef = useRef<HTMLDialogElement | null>(null);

  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  // Shopping Cart Handlers (tembleques-anita multi-product cart pattern)
  const handleAddProduct = useCallback((product: StoreProduct) => {
    setCart((prev) => {
      const next = new Map(prev);
      const existing = next.get(product.id);
      if (existing) {
        next.set(product.id, {
          ...existing,
          quantity: existing.quantity + 1,
        });
      } else {
        next.set(product.id, {
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
      return next;
    });
  }, []);

  const handleAddKitFromEditorial = useCallback(
    (line: CatalogLine, kit: KitOption) => {
      setCart((prev) => {
        const next = new Map(prev);
        const existing = next.get(kit.id);
        if (existing) {
          next.set(kit.id, {
            ...existing,
            quantity: existing.quantity + 1,
          });
        } else {
          next.set(kit.id, {
            id: kit.id,
            name: `Kit ${line.ingredientName} — ${kit.label}`,
            subtitle: `${kit.size} • Línea ${line.ingredientName}`,
            price: kit.price,
            image: line.productRenderImage,
            quantity: 1,
          });
        }
        return next;
      });
    },
    []
  );

  const handleDecrementItem = useCallback((itemId: string) => {
    setCart((prev) => {
      const next = new Map(prev);
      const existing = next.get(itemId);
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        next.delete(itemId);
      } else {
        next.set(itemId, {
          ...existing,
          quantity: existing.quantity - 1,
        });
      }
      return next;
    });
  }, []);

  const handleIncrementItem = useCallback((itemId: string) => {
    setCart((prev) => {
      const next = new Map(prev);
      const existing = next.get(itemId);
      if (!existing) return prev;
      next.set(itemId, {
        ...existing,
        quantity: existing.quantity + 1,
      });
      return next;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart(new Map());
  }, []);

  const getQuantity = useCallback(
    (itemId: string) => cart.get(itemId)?.quantity ?? 0,
    [cart]
  );

  const cartItems = Array.from(cart.values());
  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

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

  const filteredProducts =
    activeCategory === "Todos" || activeCategory === "Tarjetas por Línea"
      ? storeProducts
      : storeProducts.filter((p) => p.category === activeCategory);

  const showProductGrid = activeCategory !== "Tarjetas por Línea";
  const showEditorialCards =
    activeCategory === "Todos" || activeCategory === "Tarjetas por Línea";

  return (
    <div className="relative min-h-screen w-full bg-[#0D0A08] text-[#F4E9DF] flex flex-col items-center justify-start overflow-x-hidden pb-36">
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

      {/* 1. LINK-IN-BIO COVER (Exact Reference Design) */}
      <div className="relative z-20 w-full max-w-[480px] px-3.5 sm:px-6 pt-4">
        <ProfileHeader />

        <nav
          aria-label="Enlaces principales de HATOR"
          className="mt-3 flex flex-col gap-3.5"
        >
          {/* Pill 1: WhatsApp */}
          <ActionPillButton
            title="WhatsApp"
            subtitle="¡Contáctanos!"
            href={directWhatsappUrl}
            delay={0.25}
            icon={<MessageCircle className="w-5 h-5" />}
            rightIndicator={<ExternalLink className="w-4 h-4 opacity-70" />}
          />

          {/* Pill 2: TikTok */}
          <ActionPillButton
            title="TikTok"
            subtitle="¡Síguenos!"
            href={BRAND_INFO.tiktokUrl}
            delay={0.31}
            icon={<Music2 className="w-5 h-5" />}
            rightIndicator={<ExternalLink className="w-4 h-4 opacity-70" />}
          />

          {/* Pill 3: Instagram */}
          <ActionPillButton
            title="Instagram"
            subtitle="¡Síguenos!"
            href={BRAND_INFO.instagramUrl}
            delay={0.37}
            icon={<Instagram className="w-5 h-5" />}
            rightIndicator={<ExternalLink className="w-4 h-4 opacity-70" />}
          />

          {/* Pill 4: Página Web / Historia & Beneficios */}
          <ActionPillButton
            title="Página web"
            subtitle="¡Información!"
            onClick={() => storyDialogRef.current?.showModal()}
            delay={0.43}
            icon={<Globe className="w-5 h-5" />}
            rightIndicator={<Sparkles className="w-4 h-4 opacity-80" />}
          />

          {/* Pill 5: Catálogo de Compras Interactivo */}
          <ActionPillButton
            title="Catálogo"
            subtitle={
              totalCartItems > 0
                ? `¡Info Precios! (${totalCartItems} en tu pedido)`
                : "¡Info Precios!"
            }
            onClick={handleToggleCatalog}
            isActive={isCatalogOpen}
            delay={0.49}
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
      </div>

      {/* 2. MULTI-PRODUCT E-COMMERCE CATALOG SECTION (Expands to show multiple products together like tembleques-anita) */}
      <AnimatePresence initial={false}>
        {isCatalogOpen ? (
          <motion.section
            ref={catalogSectionRef}
            key="catalog-store-section"
            initial={{ opacity: 0, height: 0, y: 20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Catálogo de Compras de HATOR"
            className="relative z-20 w-full max-w-6xl px-3.5 sm:px-6 mt-9 overflow-hidden"
          >
            {/* Store Header Banner */}
            <div className="rounded-3xl bg-[#1C110A]/90 border border-[#5A381E]/70 p-4 sm:p-6 mb-6 backdrop-blur-md shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-amber-300 font-semibold">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Tienda Oficial • Delicia E Coco
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-white font-semibold mt-0.5">
                    Explora Nuestra Colección
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D5C0AA] mt-0.5">
                    Selecciona todos los productos o kits que desees añadir a tu
                    bolsa y envía tu pedido completo por WhatsApp.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCatalogOpen(false)}
                  className="self-start sm:self-center rounded-full border border-[#5A381E] hover:border-amber-400/50 bg-[#2A180D] px-4 py-2 text-xs font-semibold text-[#F4E9DF] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  Ocultar Catálogo ▲
                </button>
              </div>

              {/* Category Filter Pills (Exact tembleques-anita Filter Bar) */}
              <div
                role="tablist"
                aria-label="Filtrar productos por categoría"
                className="mt-4 pt-4 border-t border-[#3A2210] flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
              >
                {STORE_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-amber-500 text-[#140C06] shadow-[0_6px_20px_rgba(245,158,11,0.35)]"
                          : "bg-[#2C190E] text-[#D5C0AA] border border-[#5A381E]/70 hover:bg-[#3A2210] hover:text-white"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MULTI-PRODUCT SHOPPING GRID (Multiple Products Together!) */}
            {showProductGrid ? (
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4 px-1">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {activeCategory === "Todos"
                        ? "Todos los Productos & Kits Disponibles"
                        : activeCategory}
                    </h3>
                    <p className="text-xs text-[#D5C0AA]">
                      Mostrando {filteredProducts.length} productos disponibles
                      para compra inmediata
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredProducts.map((product) => (
                    <StoreProductCard
                      key={product.id}
                      product={product}
                      quantity={getQuantity(product.id)}
                      onAdd={handleAddProduct}
                      onRemove={handleDecrementItem}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {/* ALL EDITORIAL LINE CARDS TOGETHER (Almendra, Coco, Romero, Argán side-by-side) */}
            {showEditorialCards ? (
              <div className="pb-6">
                <div className="flex items-center justify-between mb-4 px-1">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-amber-300/90 font-semibold">
                      Comparativa de Tamaños (500ML vs 900ML)
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                      Líneas Botánicas Completas (Almendra, Coco, Romero y Argán)
                    </h3>
                    <p className="text-xs text-[#D5C0AA]">
                      También puedes tocar Producto 1 ($30) o Producto 2 ($40)
                      dentro de cada tarjeta para sumarlo a tu pedido.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                  {catalogLines.map((line) => (
                    <CatalogCard
                      key={line.id}
                      line={line}
                      getQuantity={getQuantity}
                      onAddKit={handleAddKitFromEditorial}
                      onRemoveKit={handleDecrementItem}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Minimalist Luxury Footer */}
      <footer className="relative z-20 w-full max-w-[480px] px-4 mt-10 pt-6 border-t border-[#3A2210]/60 text-center text-xs text-[#D5C0AA]/60 space-y-1">
        <p className="font-serif tracking-[0.2em] uppercase text-[#F4E9DF]/80">
          {BRAND_INFO.name} • Delicia E Coco
        </p>
        <p>Cosmética Capilar Natural • Envíos Nacionales</p>
      </footer>

      {/* Sticky Bottom E-Commerce Shopping Cart Bar (tembleques-anita CheckoutBar style) */}
      <StickyOrderBar
        cartItems={cartItems}
        onIncrement={handleIncrementItem}
        onDecrement={handleDecrementItem}
        onClear={handleClearCart}
      />

      {/* Brand Story & Benefits Native Dialog */}
      <BrandStoryDialog
        dialogRef={storyDialogRef}
        onOpenCatalog={handleOpenCatalogFromDialog}
      />
    </div>
  );
}
