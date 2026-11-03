import {
  CatalogLine,
  BrandInfo,
  StoreProduct,
  StoreCategory,
} from "@/types/catalog";

export const BRAND_INFO: BrandInfo = {
  name: "HATOR",
  subBrand: "Delicia E Coco • Alta Cosmética Capilar",
  slogan: "Sé una Diosa de tu belleza natural",
  whatsappNumber: "573000000000", // Reemplazar con el número real de la marca (código de país + número)
  whatsappDefaultMessage:
    "¡Hola HATOR / Delicia E Coco! 🌿 Me gustaría recibir asesoría personalizada sobre sus productos capilares naturales.",
  tiktokUrl: "https://www.tiktok.com/@deliciaecoco",
  instagramUrl: "https://www.instagram.com/deliciaecoco",
  websiteUrl: "#historia-marca",
  avatarUrl: "/images/hator-avatar.jpg",
  storyTitle: "El Ritual de las Diosas Egipcias y el Trópico",
  storyDescription:
    "Inspirada en Hathor, la diosa egipcia del amor, la belleza y la regeneración, nuestra firma Delicia E Coco fusiona sabiduría ancestral con biotecnología botánica prensada en frío. Cada fórmula nace libre de sulfatos agresivos, siliconas pesadas y parabenos, preservando la pureza molecular de las almendras dulces, el aceite de coco virgen y extractos herbales concentrados.",
  pillars: [
    {
      title: "Prensado en Frío 100% Puro",
      description:
        "Conservamos intactos los ácidos grasos esenciales, vitaminas A, E y biotina natural de cada semilla y fruto.",
    },
    {
      title: "Fórmulas Libres de Sal y Parabenos",
      description:
        "Ideales para cabellos con procesos químicos, alisados orgánicos, rizos definidos o hebras fragilizadas.",
    },
    {
      title: "Ritual Completo en 4 Pasos",
      description:
        "Limpieza gentil (Shampoo), sellado cuticular (Acondicionador), nutrición profunda (Tratamiento 600g) y activación folicular (Tónico).",
    },
  ],
};

export const STORE_CATEGORIES: StoreCategory[] = [
  "Todos",
  "Kits 500ML",
  "Kits 900ML",
  "Individuales",
  "Tarjetas por Línea",
];

/**
 * ESCALABILIDAD DEL CATÁLOGO:
 * Para agregar o actualizar líneas (ej. Coco, Romero, Argán, Cacao):
 * 1. Guarda el PNG sin fondo de los envases en `/public/images/<linea>-kit.png`.
 * 2. Duplica un bloque en `catalogLines` cambiando `id`, `emoji`, `ingredientName`, `bannerImage` y `productRenderImage`.
 */
export const catalogLines: CatalogLine[] = [
  {
    id: "almendra",
    emoji: "🌰",
    ingredientName: "Almendra",
    tagline: "Nutrición Profunda & Reparación de Hebra",
    benefitBadge: "Best Seller • Restauración Total",
    bannerImage: "/images/almonds-banner.jpg",
    bannerFallbackUrl:
      "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1000&q=85",
    productRenderImage: "/images/almendra-kit-circle.png",
    accentColor: "#8C5828",
    circleBgColor: "#E6D7C8",
    cardBgColor: "#F4E9DF",
    kits: [
      {
        id: "almendra-500",
        label: "Producto 1",
        size: "500ML",
        price: 30,
        items: [
          "Shampoo 500ml,",
          "Acondicionador 500ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
      {
        id: "almendra-900",
        label: "Producto 2",
        size: "900ML",
        price: 40,
        badge: "Tamaño Familiar • Más Rentable",
        items: [
          "Shampoo 900ml,",
          "Acondicionador 900ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
    ],
  },
  {
    id: "coco",
    emoji: "🥥",
    ingredientName: "Coco",
    tagline: "Hidratación Intensa & Brillo Espejo",
    benefitBadge: "Línea Insignia • Delicia E Coco",
    bannerImage:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1000&q=85",
    bannerFallbackUrl:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1000&q=85",
    productRenderImage: "/images/almendra-kit-circle.png",
    accentColor: "#6E4726",
    circleBgColor: "#E6D7C8",
    cardBgColor: "#F4E9DF",
    kits: [
      {
        id: "coco-500",
        label: "Producto 1",
        size: "500ML",
        price: 30,
        items: [
          "Shampoo 500ml,",
          "Acondicionador 500ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
      {
        id: "coco-900",
        label: "Producto 2",
        size: "900ML",
        price: 40,
        badge: "Máxima Hidratación",
        items: [
          "Shampoo 900ml,",
          "Acondicionador 900ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
    ],
  },
  {
    id: "romero",
    emoji: "🌿",
    ingredientName: "Romero",
    tagline: "Crecimiento Acelerado & Fuerza Folicular",
    benefitBadge: "Anticaída • Densidad Capilar",
    bannerImage:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=1000&q=85",
    bannerFallbackUrl:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=1000&q=85",
    productRenderImage: "/images/almendra-kit-circle.png",
    accentColor: "#3F5E3B",
    circleBgColor: "#E6D7C8",
    cardBgColor: "#F4E9DF",
    kits: [
      {
        id: "romero-500",
        label: "Producto 1",
        size: "500ML",
        price: 30,
        items: [
          "Shampoo 500ml,",
          "Acondicionador 500ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
      {
        id: "romero-900",
        label: "Producto 2",
        size: "900ML",
        price: 40,
        badge: "Tratamiento Intensivo",
        items: [
          "Shampoo 900ml,",
          "Acondicionador 900ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
    ],
  },
  {
    id: "argan",
    emoji: "✨",
    ingredientName: "Argán",
    tagline: "Elixir de Oro & Sellado de Puntas",
    benefitBadge: "Efecto Seda • Control Frizz",
    bannerImage:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85",
    bannerFallbackUrl:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85",
    productRenderImage: "/images/almendra-kit-circle.png",
    accentColor: "#9A6B26",
    circleBgColor: "#E6D7C8",
    cardBgColor: "#F4E9DF",
    kits: [
      {
        id: "argan-500",
        label: "Producto 1",
        size: "500ML",
        price: 30,
        items: [
          "Shampoo 500ml,",
          "Acondicionador 500ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
      {
        id: "argan-900",
        label: "Producto 2",
        size: "900ML",
        price: 40,
        badge: "Lujo Capilar",
        items: [
          "Shampoo 900ml,",
          "Acondicionador 900ml,",
          "Tratamiento capilar 600g,",
          "Tónico acelerador 500ml",
        ],
      },
    ],
  },
];

/**
 * PRODUCTOS DEL CATÁLOGO DE COMPRAS (Estilo Tienda E-Commerce como tembleques-anita)
 * Se muestran todos juntos en grilla para que la clienta agregue múltiples productos al carrito.
 */
export const storeProducts: StoreProduct[] = [
  {
    id: "almendra-500",
    name: "Kit Almendra — Producto 1",
    subtitle: "500ML • Nutrición Profunda",
    category: "Kits 500ML",
    ingredientLine: "Almendra",
    emoji: "🌰",
    price: 30,
    image: "/images/almendra-kit-circle.png",
    bannerImage: "/images/almonds-banner.jpg",
    badge: "Más Popular",
    items: [
      "Shampoo 500ml",
      "Acondicionador 500ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "almendra-900",
    name: "Kit Almendra — Producto 2",
    subtitle: "900ML • Tamaño Familiar",
    category: "Kits 900ML",
    ingredientLine: "Almendra",
    emoji: "🌰",
    price: 40,
    image: "/images/almendra-kit-circle.png",
    bannerImage: "/images/almonds-banner.jpg",
    badge: "Tamaño Familiar",
    items: [
      "Shampoo 900ml",
      "Acondicionador 900ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "coco-500",
    name: "Kit Coco — Producto 1",
    subtitle: "500ML • Hidratación & Brillo",
    category: "Kits 500ML",
    ingredientLine: "Coco",
    emoji: "🥥",
    price: 30,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
    items: [
      "Shampoo 500ml",
      "Acondicionador 500ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "coco-900",
    name: "Kit Coco — Producto 2",
    subtitle: "900ML • Hidratación Intensa",
    category: "Kits 900ML",
    ingredientLine: "Coco",
    emoji: "🥥",
    price: 40,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80",
    badge: "Set Completo",
    items: [
      "Shampoo 900ml",
      "Acondicionador 900ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "romero-500",
    name: "Kit Romero — Producto 1",
    subtitle: "500ML • Anticaída & Crecimiento",
    category: "Kits 500ML",
    ingredientLine: "Romero",
    emoji: "🌿",
    price: 30,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=800&q=80",
    badge: "Más Popular",
    items: [
      "Shampoo 500ml",
      "Acondicionador 500ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "romero-900",
    name: "Kit Romero — Producto 2",
    subtitle: "900ML • Fuerza Folicular",
    category: "Kits 900ML",
    ingredientLine: "Romero",
    emoji: "🌿",
    price: 40,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=800&q=80",
    badge: "Tamaño Familiar",
    items: [
      "Shampoo 900ml",
      "Acondicionador 900ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "argan-500",
    name: "Kit Argán — Producto 1",
    subtitle: "500ML • Efecto Seda & Antifrizz",
    category: "Kits 500ML",
    ingredientLine: "Argán",
    emoji: "✨",
    price: 30,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    badge: "Exclusivo",
    items: [
      "Shampoo 500ml",
      "Acondicionador 500ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "argan-900",
    name: "Kit Argán — Producto 2",
    subtitle: "900ML • Sellado de Puntas",
    category: "Kits 900ML",
    ingredientLine: "Argán",
    emoji: "✨",
    price: 40,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    badge: "Set Completo",
    items: [
      "Shampoo 900ml",
      "Acondicionador 900ml",
      "Tratamiento capilar 600g",
      "Tónico acelerador 500ml",
    ],
  },
  {
    id: "tratamiento-600g",
    name: "Tratamiento Capilar Intensivo",
    subtitle: "600G • Mascarilla Ultra Nutritiva",
    category: "Individuales",
    ingredientLine: "Almendra & Coco",
    emoji: "🥥",
    price: 12,
    image: "/images/almendra-kit-circle.png",
    bannerImage: "/images/almonds-banner.jpg",
    badge: "Best Seller",
    items: [
      "Pote de 600g de nutrición profunda",
      "Repara puntas abiertas y daño térmico",
      "Prensado en frío 100% natural",
    ],
  },
  {
    id: "tonico-500ml",
    name: "Tónico Acelerador Botánico",
    subtitle: "500ML • Activador Folicular",
    category: "Individuales",
    ingredientLine: "Romero & Biotina",
    emoji: "🌿",
    price: 10,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=800&q=80",
    badge: "Nuevo",
    items: [
      "Gotero / Spray de 500ml",
      "Detiene la caída y estimula el crecimiento",
      "Sin alcohol ni residuos grasos",
    ],
  },
  {
    id: "duo-shampoo-acond-500",
    name: "Dúo Shampoo + Acondicionador",
    subtitle: "500ML c/u • Limpieza Sin Sal",
    category: "Individuales",
    ingredientLine: "Almendra",
    emoji: "🌰",
    price: 18,
    image: "/images/almendra-kit-circle.png",
    bannerImage: "/images/almonds-banner.jpg",
    items: [
      "Shampoo Botánico Sin Sal 500ml",
      "Acondicionador Sellador Cuticular 500ml",
      "Ideal para cabellos con keratina o tinte",
    ],
  },
  {
    id: "duo-shampoo-acond-900",
    name: "Dúo Familiar Shampoo + Acond.",
    subtitle: "900ML c/u • Rendimiento Extendido",
    category: "Individuales",
    ingredientLine: "Coco",
    emoji: "🥥",
    price: 24,
    image: "/images/almendra-kit-circle.png",
    bannerImage:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80",
    badge: "Tamaño Familiar",
    items: [
      "Shampoo Botánico Sin Sal 900ml",
      "Acondicionador Sellador Cuticular 900ml",
      "Fórmula nutritiva de coco virgen",
    ],
  },
];
