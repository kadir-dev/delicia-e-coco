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
  websiteUrl: string;
  avatarUrl: string;
  storyTitle: string;
  storyDescription: string;
  pillars: BrandPillar[];
}
