"use client";

import { useState, useRef, useCallback } from "react";
import {
  ShoppingBag,
  Sparkles,
  Instagram,
  Music2,
  MessageCircle,
  Heart,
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
import { NavbarCeremonia } from "@/components/NavbarCeremonia";
import { HeroCeremonia } from "@/components/HeroCeremonia";
import { StoreProductCard } from "@/components/StoreProductCard";
import { CatalogCard } from "@/components/CatalogCard";
import { HairQuizSection } from "@/components/HairQuizSection";
import { RitualAndHeritageSection } from "@/components/RitualAndHeritageSection";
import { StickyOrderBar } from "@/components/StickyOrderBar";
import { BrandStoryDialog } from "@/components/BrandStoryDialog";

const INGREDIENT_FILTERS = [
  { id: "Todas", label: "Todas las Líneas", emoji: "✦" },
  { id: "Coco", label: "Coco Virgen", emoji: "🥥" },
  { id: "Almendra", label: "Almendra Dulce", emoji: "🌰" },
  { id: "Romero", label: "Romero Botánico", emoji: "🌿" },
  { id: "Argán", label: "Argán Dorado", emoji: "✨" },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] =
    useState<StoreCategory>("Todos");
  const [activeIngredient, setActiveIngredient] = useState<string>("Todas");
  const [cart, setCart] = useState<Map<string, CartItem>>(new Map());
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  const catalogSectionRef = useRef<HTMLElement | null>(null);
  const storyDialogRef = useRef<HTMLDialogElement | null>(null);

  const directWhatsappUrl = `https://wa.me/${
    BRAND_INFO.whatsappNumber
  }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;

  // Shopping Bag Handlers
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
            name: `Kit ${line.ingredientName} — ${kit.size}`,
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

  const handleOpenCatalogFromDialog = () => {
    catalogSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Filter store products by Category AND Ingredient
  const filteredProducts = storeProducts.filter((product) => {
    const matchesCategory =
      activeCategory === "Todos" ||
      activeCategory === "Comparativa por Línea" ||
      product.category === activeCategory;

    const matchesIngredient =
      activeIngredient === "Todas" ||
      product.ingredientLine
        .toLowerCase()
        .includes(activeIngredient.toLowerCase());

    return matchesCategory && matchesIngredient;
  });

  const showProductGrid = activeCategory !== "Comparativa por Línea";

  return (
    <div className="min-h-screen w-full bg-[#FBF7F2] text-[#1E140E] flex flex-col">
      {/* 1. CEREMONIA GLOBAL HEADER & ANNOUNCEMENT BAR */}
      <NavbarCeremonia
        totalCartItems={totalCartItems}
        onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
        onOpenStoryModal={() => storyDialogRef.current?.showModal()}
      />

      <main className="flex-1">
        {/* 2. CEREMONIA EDITORIAL HERO + MARQUEE */}
        <HeroCeremonia
          onAddProduct={handleAddProduct}
          onOpenStoryModal={() => storyDialogRef.current?.showModal()}
        />

        {/* 3. MAIN E-COMMERCE SHOPPING COLLECTION ("LOS MÁS VENDIDOS & RITUALES") */}
        <section
          id="coleccion"
          ref={catalogSectionRef}
          aria-label="Colección de Productos Delicia E Coco"
          className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          {/* Section Header + Category Filters */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B83B24] font-bold">
                <ShoppingBag className="w-3.5 h-3.5" />
                Tienda Oficial • Alta Botánica Capilar
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-semibold text-[#1E140E]">
                Rituales &{" "}
                <span className="italic font-normal text-[#B83B24]">
                  Más Vendidos
                </span>
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#5A4232] max-w-2xl">
                Elige tu Kit Completo de 4 Pasos en presentación personal de{" "}
                <strong>500ML ($30 USD)</strong>, tamaño familiar de{" "}
                <strong>900ML ($40 USD)</strong> o productos individuales.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar por tipo de producto"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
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
                    className={`shrink-0 rounded-full px-4 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1E140E] text-[#FBF7F2] shadow-md"
                        : "bg-[#F3EAE0] text-[#5A4232] hover:bg-[#E5D5C3] hover:text-[#1E140E]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ingredient Filter Bar */}
          {showProductGrid ? (
            <div className="mb-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-[#E5D5C3]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#85654E] mr-2 shrink-0">
                Ingrediente:
              </span>
              {INGREDIENT_FILTERS.map((ing) => {
                const active = activeIngredient === ing.id;
                return (
                  <button
                    key={ing.id}
                    type="button"
                    onClick={() => setActiveIngredient(ing.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#B83B24] text-white shadow-sm"
                        : "bg-white border border-[#E5D5C3] text-[#5A4232] hover:border-[#B83B24]"
                    }`}
                  >
                    <span>{ing.emoji}</span>
                    <span>{ing.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* Product Grid */}
          {showProductGrid ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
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
          ) : null}

          {/* 4. SIDE-BY-SIDE BOTANICAL LINES COMPARISON (500ML vs 900ML) */}
          <div id="lineas-botanicas" className="mt-16 pt-14 border-t border-[#E5D5C3]">
            <div className="max-w-2xl mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B83B24] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Comparativa Directa de Formatos
              </span>
              <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1E140E]">
                Nuestras 4 Líneas Botánicas (500ML vs 900ML)
              </h3>
              <p className="mt-1.5 text-sm text-[#5A4232]">
                Compara los beneficios de cada ingrediente y toca{" "}
                <strong>Ritual 500ML ($30)</strong> o{" "}
                <strong>Ritual 900ML ($40)</strong> para sumarlo directamente a
                tu bolsa.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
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
        </section>

        {/* 5. CEREMONIA INTERACTIVE 3-STEP HAIR QUIZ */}
        <HairQuizSection onAddProduct={handleAddProduct} />

        {/* 6. 4-STEP RITUAL GUIDE, CLIENT HD LOGO HERITAGE & COMMUNITY REVIEWS */}
        <RitualAndHeritageSection />
      </main>

      {/* 7. LUXURY EDITORIAL FOOTER */}
      <footer className="bg-[#121316] text-[#FBF7F2] pt-14 pb-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column with Restored HD Logo */}
            <div className="md:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_INFO.logoHdUrl}
                  alt={BRAND_INFO.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-2xl object-contain bg-[#1B1C20] border border-[#F2B84B]/40 p-1"
                />
                <div>
                  <p className="font-serif text-2xl font-bold tracking-[0.12em] text-white">
                    {BRAND_INFO.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#F2B84B]">
                    Cosmética Natural • {BRAND_INFO.slogan} ({BRAND_INFO.biblicalVerse})
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-[#D4BEA7] max-w-sm leading-relaxed">
                {BRAND_INFO.biblicalQuote} Fórmulas capilares prensadas en frío,
                libres de sal y parabenos, creadas para honrar tu belleza
                natural.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B84B] text-[#1E140E] px-4 py-2 text-xs font-extrabold hover:bg-[#F9D47E] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp {BRAND_INFO.whatsappDisplayNumber}
                </a>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Delicia E Coco"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={BRAND_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok de Delicia E Coco"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <Music2 className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold uppercase tracking-[0.18em] text-[#F2B84B] text-xs mb-3">
                Explorar Tienda
              </p>
              <ul className="space-y-2 text-[#D4BEA7]">
                <li>
                  <a href="#coleccion" className="hover:text-white transition-colors">
                    Kits Personales 500ML ($30 USD)
                  </a>
                </li>
                <li>
                  <a href="#coleccion" className="hover:text-white transition-colors">
                    Kits Familiares 900ML ($40 USD)
                  </a>
                </li>
                <li>
                  <a href="#coleccion" className="hover:text-white transition-colors">
                    Tónico Acelerador Botánico ($10 USD)
                  </a>
                </li>
                <li>
                  <a href="#coleccion" className="hover:text-white transition-colors">
                    Tratamiento Capilar 600g ($12 USD)
                  </a>
                </li>
                <li>
                  <a href="#test-capilar" className="hover:text-white transition-colors">
                    Test de Diagnóstico Capilar
                  </a>
                </li>
              </ul>
            </div>

            {/* Clean Standards Column */}
            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold uppercase tracking-[0.18em] text-[#F2B84B] text-xs mb-3">
                Estándar Limpio Delicia E Coco
              </p>
              <ul className="space-y-2 text-[#D4BEA7]">
                <li>✦ 100% Aceites Botánicos Prensados en Frío</li>
                <li>✦ 0% Sulfatos Agresivos, Sal ni Parabenos</li>
                <li>✦ Ideal para Rizos, Afro, Ondas, Lisos y Keratinas</li>
                <li>✦ Envíos Seguros a Nivel Nacional</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D4BEA7]/70">
            <p>
              © {new Date().getFullYear()} {BRAND_INFO.name} • Cosmética
              Natural. Todos los derechos reservados.
            </p>
            <p className="inline-flex items-center gap-1">
              Hecho con <Heart className="w-3.5 h-3.5 text-[#B83B24] fill-current" />{" "}
              Sé Tú Mismo • Efesios 5:29
            </p>
          </div>
        </div>
      </footer>

      {/* 8. STICKY SHOPPING BAG & WHATSAPP CHECKOUT BAR */}
      <StickyOrderBar
        cartItems={cartItems}
        isCartDrawerOpen={isCartDrawerOpen}
        onCloseCartDrawer={() => setIsCartDrawerOpen(false)}
        onIncrement={handleIncrementItem}
        onDecrement={handleDecrementItem}
        onClear={handleClearCart}
      />

      {/* 9. BRAND MANIFESTO & HD LOGO NATIVE MODAL */}
      <BrandStoryDialog
        dialogRef={storyDialogRef}
        onOpenCatalog={handleOpenCatalogFromDialog}
      />
    </div>
  );
}
