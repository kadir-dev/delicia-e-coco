export interface KitOption {
  id: string;
  label: string; // e.g., "Producto 1" | "Producto 2"
  size: string; // e.g., "500ML" | "900ML"
  price: number; // e.g., 30 | 40
  items: string[];
  badge?: string;
}

export interface CatalogLine {
  id: string;
  emoji: string; // e.g., "🌰" | "🥥" | "🌿" | "✨"
  ingredientName: string; // e.g., "Almendra", "Coco", "Romero", "Argán"
  tagline: string;
  benefitBadge: string;
  bannerImage: string;
  bannerFallbackUrl?: string;
  productRenderImage: string; // Ruta en /public/images/*.png (transparente)
  accentColor: string;
  circleBgColor: string;
  cardBgColor: string;
  kits: [KitOption, KitOption];
}

export type StoreCategory =
  | "Todos"
  | "Kits 500ML"
  | "Kits 900ML"
  | "Individuales"
  | "Tarjetas por Línea";

export type ProductBadge =
  | "Más Popular"
  | "Tamaño Familiar"
  | "Best Seller"
  | "Set Completo"
  | "Nuevo"
  | "Exclusivo";

export interface StoreProduct {
  id: string;
  name: string;
  subtitle: string;
  category: "Kits 500ML" | "Kits 900ML" | "Individuales";
  ingredientLine: string;
  emoji: string;
  price: number;
  image: string;
  bannerImage?: string;
  badge?: ProductBadge;
  items: string[];
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
}

export interface SelectedOrder {
  line: CatalogLine;
  kit: KitOption;
}

export interface BrandPillar {
  title: string;
  description: string;
}

export interface BrandInfo {
  name: string;
  subBrand: string;
  slogan: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  tiktokUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  avatarUrl: string;
  storyTitle: string;
  storyDescription: string;
  pillars: BrandPillar[];
}
