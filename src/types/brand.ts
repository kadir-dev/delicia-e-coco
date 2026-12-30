export type ProductOfferId =
  | "tonico-500ml"
  | "edicion-regalo"
  | "duo-familiar";

export type OfferBadgeTone = "terracotta" | "amber" | "botanical";

export type IngredientIconKey =
  | "leaf"
  | "flame"
  | "sparkles"
  | "sprout"
  | "droplets"
  | "sun";

export type BenefitIconKey = "sprout" | "shield" | "sparkles" | "droplets";

export interface BrandPillar {
  title: string;
  description: string;
}

export interface BrandInfo {
  name: string;
  subtitle: string;
  slogan: string;
  biblicalVerse: string;
  biblicalQuote: string;
  whatsappNumber: string;
  whatsappDisplayNumber: string;
  whatsappDefaultMessage: string;
  instagramUrl: string;
  instagramHandle: string;
  tiktokUrl: string;
  tiktokHandle: string;
  logoUrl: string;
  ogCoverUrl: string;
  heroImage: string;
  benefitsSheetImage: string;
  storyTitle: string;
  storyDescription: string;
  usageNotice: string;
  countryLabel: string;
  pillars: BrandPillar[];
}

export interface BotanicalIngredient {
  id: string;
  name: string;
  shortRole: string;
  description: string;
  accentTag: string;
  icon: IngredientIconKey;
}

export interface CoreBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: BenefitIconKey;
}

export interface ProductOffer {
  id: ProductOfferId;
  name: string;
  shortName: string;
  subtitle: string;
  volumeLabel: string;
  price: number;
  compareAtPrice?: number;
  badge: string;
  badgeTone: OfferBadgeTone;
  description: string;
  highlights: string[];
  image: string;
  secondaryImage?: string;
  idealFor: string;
  featured?: boolean;
}

export interface HairProfile {
  id: string;
  label: string;
  headline: string;
  summary: string;
  recommendedFrequency: string;
  applicationTip: string;
  recommendedOfferId: ProductOfferId;
  emoji: string;
}

export interface ApplicationStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
}

export interface EditorialGalleryItem {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
  aspect: "portrait" | "square" | "wide";
}

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
}

export type AddCartItemInput = Pick<
  CartItem,
  "id" | "name" | "subtitle" | "price" | "image"
>;

export interface UseCartReturn {
  items: CartItem[];
  isHydrated: boolean;
  totalItems: number;
  subtotal: number;
  addItem: (item: AddCartItemInput, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  buildWhatsAppOrderUrl: (customerNote?: string) => string;
}
