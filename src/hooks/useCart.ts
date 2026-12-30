"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BRAND_INFO } from "@/data/brandData";
import { AddCartItemInput, CartItem, UseCartReturn } from "@/types/brand";

const STORAGE_KEY = "delicia_ecoco_cart_v2";

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.subtitle === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.image === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // Hydrate from localStorage on client mount to prevent Next.js hydration mismatch
  useEffect(() => {
    setItems(readStoredCart());
    setIsHydrated(true);

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setItems(readStoredCart());
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Persist changes to localStorage only after hydration completes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode write errors gracefully
    }
  }, [items, isHydrated]);

  const addItem = useCallback((item: AddCartItemInput, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === item.id);
      if (existingIndex === -1) {
        return [...prev, { ...item, quantity: safeQty }];
      }
      return prev.map((entry, idx) =>
        idx === existingIndex
          ? { ...entry, quantity: entry.quantity + safeQty }
          : entry
      );
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    const nextQty = Math.floor(quantity);
    setItems((prev) => {
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.id !== itemId);
      }
      return prev.map((entry) =>
        entry.id === itemId ? { ...entry, quantity: nextQty } : entry
      );
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (itemId: string) =>
      items.find((entry) => entry.id === itemId)?.quantity ?? 0,
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0),
    [items]
  );

  const buildWhatsAppOrderUrl = useCallback(
    (customerNote?: string) => {
      if (items.length === 0) {
        return `https://wa.me/${
          BRAND_INFO.whatsappNumber
        }?text=${encodeURIComponent(BRAND_INFO.whatsappDefaultMessage)}`;
      }

      const itemLines = items.map(
        (entry) =>
          `• ${entry.name} x${entry.quantity} — $${(
            entry.price * entry.quantity
          ).toFixed(2)} USD`
      );

      const messageLines = [
        `Hola ${BRAND_INFO.name} 🌿 Quiero confirmar este pedido:`,
        "",
        ...itemLines,
        "",
        `*Total estimado: $${subtotal.toFixed(2)} USD*`,
      ];

      const trimmedNote = customerNote?.trim();
      if (trimmedNote) {
        messageLines.push("", `Nota: ${trimmedNote}`);
      }

      messageLines.push(
        "",
        "¿Me confirman disponibilidad y opciones de entrega en Panamá?"
      );

      return `https://wa.me/${
        BRAND_INFO.whatsappNumber
      }?text=${encodeURIComponent(messageLines.join("\n"))}`;
    },
    [items, subtotal]
  );

  return {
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
  };
}
