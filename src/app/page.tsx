"use client";

import { useCallback, useState } from "react";
import { PRODUCT_OFFERS } from "@/data/brandData";
import { useCart } from "@/hooks/useCart";
import { ProductOffer } from "@/types/brand";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsAndFormulaSection } from "@/components/BenefitsAndFormulaSection";
import { OffersAndRoutineSection } from "@/components/OffersAndRoutineSection";
import { RitualAndFamilySection } from "@/components/RitualAndFamilySection";
import { HeritageAndGallerySection } from "@/components/HeritageAndGallerySection";
import { Footer } from "@/components/Footer";
import { StickyCartDrawer } from "@/components/StickyCartDrawer";

export default function HomePage() {
  const {
    items,
    isHydrated,
    totalItems,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
    buildWhatsAppOrderUrl,
  } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddOffer = useCallback(
    (offer: ProductOffer) => {
      addItem({
        id: offer.id,
        name: offer.name,
        subtitle: offer.subtitle,
        price: offer.price,
        image: offer.image,
      });
    },
    [addItem]
  );

  const handleOrderPrimary = useCallback(
    (offer: ProductOffer) => {
      handleAddOffer(offer);
      setIsCartOpen(true);
    },
    [handleAddOffer]
  );

  const flagshipQty = isHydrated ? getItemQuantity(PRODUCT_OFFERS[0].id) : 0;

  return (
    <div className="min-h-screen w-full bg-cream text-espresso flex flex-col">
      {/* 1. Sticky Editorial Navbar */}
      <Navbar
        totalItems={totalItems}
        isHydrated={isHydrated}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {/* 2. Above-the-Fold Botanical Editorial Hero */}
        <HeroSection
          heroProductQty={flagshipQty}
          onOrderPrimary={handleOrderPrimary}
          onQuickAdd={handleAddOffer}
        />

        {/* 3. 4 Real Benefits + Interactive Alchemy of 6 Ingredients */}
        <BenefitsAndFormulaSection />

        {/* 4. 1-Click Hair Need Selector + 3 Real Presentations */}
        <OffersAndRoutineSection
          getItemQuantity={(id) => (isHydrated ? getItemQuantity(id) : 0)}
          onAddItem={handleAddOffer}
          onUpdateQuantity={updateQuantity}
        />

        {/* 5. 3-Step Daily Ritual + Family & Curls Care */}
        <RitualAndFamilySection />

        {/* 6. High-Contrast Brand Heritage (#1C1E21) + Asymmetric Editorial Bento Grid */}
        <HeritageAndGallerySection />
      </main>

      {/* 7. Minimalist Editorial Footer */}
      <Footer />

      {/* Persistent Sticky Order Bar + Slide-Over Cart Drawer */}
      <StickyCartDrawer
        items={items}
        totalItems={totalItems}
        subtotal={subtotal}
        isHydrated={isHydrated}
        isOpen={isCartOpen}
        onOpen={() => setIsCartOpen(true)}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        buildWhatsAppOrderUrl={buildWhatsAppOrderUrl}
      />
    </div>
  );
}
