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
  emoji: string;
  ingredientName: string; // e.g., "Coco Virgen", "Almendra Dulce", "Romero Botánico", "Argán Dorado"
  shortName: string; // e.g., "Coco", "Almendra", "Romero", "Argán"
  tagline: string;
  benefitBadge: string;
  description: string;
  idealFor: string;
  keyIngredients: string[];
  bannerImage: string;
  bannerFallbackUrl?: string;
  productRenderImage: string;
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
  | "Comparativa por Línea";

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
  compareAtPrice?: number;
  rating: number;
  reviewsCount: number;
  idealFor: string;
  description: string;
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

export interface BrandPillar {
  title: string;
  description: string;
}

export interface RitualStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  hairType: string;
  productUsed: string;
  rating: number;
  quote: string;
}

export interface BrandInfo {
  name: string;
  subBrand: string;
  slogan: string;
  biblicalVerse: string;
  biblicalQuote: string;
  whatsappNumber: string;
  whatsappDisplayNumber: string;
  whatsappDefaultMessage: string;
  tiktokUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  avatarUrl: string;
  logoHdUrl: string;
  logoTransparentUrl: string;
  emblemHdUrl: string;
  heroEditorialImage: string;
  ritualIngredientsImage: string;
  storyTitle: string;
  storyDescription: string;
  pillars: BrandPillar[];
}
