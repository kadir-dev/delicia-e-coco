import {
  ApplicationStep,
  BotanicalIngredient,
  BrandInfo,
  CoreBenefit,
  EditorialGalleryItem,
  HairProfile,
  ProductOffer,
} from "@/types/brand";

export const BRAND_INFO: BrandInfo = {
  name: "DELICIA E COCO",
  subtitle: "Cosmética Natural",
  slogan: "Sé Tú Mismo",
  biblicalVerse: "Efesios 5:29",
  biblicalQuote:
    "Porque nadie aborreció jamás a su propia carne, sino que la sustenta y la cuida.",
  whatsappNumber: "50768799849",
  whatsappDisplayNumber: "6879-9849",
  whatsappDefaultMessage:
    "Hola Delicia E Coco 🌿 Quiero recibir asesoría y conocer disponibilidad del Tónico Capilar Fortalecedor Natural.",
  instagramUrl: "https://www.instagram.com/delicia_ecoco",
  instagramHandle: "@delicia_ecoco",
  tiktokUrl: "https://www.tiktok.com/@delicia_ecoco",
  tiktokHandle: "@delicia_ecoco",
  logoUrl: "/images/deliz/logo-oficial.webp",
  ogCoverUrl: "/images/deliz/og-cover.jpg",
  heroImage: "/images/deliz/hero-tonico.webp",
  benefitsSheetImage: "/images/deliz/ficha-beneficios.webp",
  storyTitle: "Botánica Real para Honrar tus Raíces y tu Cabello Natural",
  storyDescription:
    "En DELICIA E COCO elaboramos nuestro Tónico Capilar Fortalecedor 100% natural con ingredientes botánicos reales —hojas de guayaba rosada, canela en rama, clavito de olor, aceite de romero, extracto de semilla de pomelo y aceite esencial de naranja— pensados para fortalecer desde la raíz, cuidar tu cuero cabelludo y celebrar tu identidad sin químicos agresivos.",
  usageNotice: "Solo uso externo • Fórmula 100% Natural",
  countryLabel: "Panamá • Envíos Nacionales",
  pillars: [
    {
      title: "6 Activos Botánicos Reales",
      description:
        "Infusión concentrada de guayaba rosada, canela en rama, clavito de olor, romero, semilla de pomelo y naranja.",
    },
    {
      title: "100% Libre de Químicos Agresivos",
      description:
        "Sin sal, sulfatos ni siliconas pesadas; apto para todo tipo de textura, rizos naturales, afro y cuero cabelludo sensible.",
    },
    {
      title: "Amor Propio & Fe (Efesios 5:29)",
      description:
        "Cuidar tu cabello es un acto diario de gratitud, identidad y respeto por tu belleza auténtica.",
    },
  ],
};

export const CLEAN_STANDARDS_MARQUEE: string[] = [
  "Tónico Capilar Fortalecedor 100% Natural",
  "Hoja de Guayaba Rosada & Romero",
  "Canela en Rama & Clavito de Olor",
  "Frena la Caída desde la Raíz",
  "Semilla de Pomelo & Esencia de Naranja",
  "Sé Tú Mismo • Efesios 5:29",
  "Sin Enjuague • Solo Uso Externo",
  "Envíos a Todo Panamá",
];

export const BOTANICAL_INGREDIENTS: BotanicalIngredient[] = [
  {
    id: "guayaba-rosada",
    name: "Hoja de Guayaba Rosada",
    shortRole: "Anticaída & Vitamina B",
    description:
      "Rica en vitamina B y antioxidantes; frena la caída y fortalece el folículo desde la raíz.",
    accentTag: "Activo Base",
    icon: "leaf",
  },
  {
    id: "canela-en-rama",
    name: "Canela en Rama",
    shortRole: "Activación Folicular",
    description:
      "Activa la microcirculación del cuero cabelludo para despertar los folículos y acelerar el crecimiento.",
    accentTag: "Crecimiento",
    icon: "flame",
  },
  {
    id: "clavito-de-olor",
    name: "Clavito de Olor",
    shortRole: "Vitalidad & Brillo",
    description:
      "Revitaliza la raíz, aporta brillo natural y purifica el cuero cabelludo de forma gentil.",
    accentTag: "Purificante",
    icon: "sparkles",
  },
  {
    id: "aceite-de-romero",
    name: "Aceite de Romero",
    shortRole: "Densidad & Fuerza",
    description:
      "Estimula la densidad capilar, fortalece las hebras nuevas y nutre profundamente desde el bulbo.",
    accentTag: "Densidad",
    icon: "sprout",
  },
  {
    id: "semilla-de-pomelo",
    name: "Extracto de Semilla de Pomelo",
    shortRole: "Equilibrio & Limpieza",
    description:
      "Limpia suavemente y protege el equilibrio natural del cuero cabelludo sin químicos agresivos.",
    accentTag: "Equilibrio",
    icon: "droplets",
  },
  {
    id: "aceite-naranja",
    name: "Aceite Esencial de Naranja",
    shortRole: "Frescura & Luminosidad",
    description:
      "Aporta suavidad, frescura cítrica natural y luminosidad visible a lo largo de la hebra.",
    accentTag: "Brillo Cítrico",
    icon: "sun",
  },
];

export const CORE_BENEFITS: CoreBenefit[] = [
  {
    id: "crecimiento-saludable",
    number: "01",
    title: "Estimula el crecimiento saludable",
    description:
      "La sinergia de canela en rama, aceite de romero y hoja de guayaba despierta la microcirculación y favorece nuevos brotes fuertes.",
    icon: "sprout",
  },
  {
    id: "frena-caida",
    number: "02",
    title: "Frena la caída y fortalece desde la raíz",
    description:
      "Nutre el bulbo capilar con antioxidantes botánicos para reducir el quiebre y la caída excesiva en cada lavado.",
    icon: "shield",
  },
  {
    id: "brillo-suavidad-volumen",
    number: "03",
    title: "Aporta brillo, suavidad y volumen",
    description:
      "El clavito de olor y el aceite esencial de naranja dejan tu melena con cuerpo natural, frescura y luminosidad sin sensación grasa.",
    icon: "sparkles",
  },
  {
    id: "limpia-revitaliza",
    number: "04",
    title: "Limpia y revitaliza el cuero cabelludo",
    description:
      "El extracto de semilla de pomelo purifica suavemente y mantiene un cuero cabelludo sano, equilibrado y fresco.",
    icon: "droplets",
  },
];

export const PRODUCT_OFFERS: ProductOffer[] = [
  {
    id: "tonico-500ml",
    name: "Tónico Capilar Fortalecedor 500ml",
    shortName: "Tónico 500ml",
    subtitle: "Envase con atomizador ergonómico • Fórmula original 100% natural",
    volumeLabel: "500 ml",
    price: 10,
    badge: "Más Pedido",
    badgeTone: "terracotta",
    description:
      "Nuestra presentación estrella de 500ml con gatillo spray de aplicación directa a la raíz. Elaborado con los 6 ingredientes botánicos reales para uso diario sin enjuague.",
    highlights: [
      "Contenido real: 500ml con atomizador de precisión",
      "6 activos naturales: guayaba, canela, clavo, romero, pomelo y naranja",
      "Textura ligera sin enjuague — no engrasa ni apelmaza",
    ],
    image: "/images/deliz/producto-tonico-500ml.webp",
    secondaryImage: "/images/deliz/hero-tonico.webp",
    idealFor: "Inicio de rutina diaria fortalecedora y control de caída",
    featured: true,
  },
  {
    id: "edicion-regalo",
    name: "Edición Regalo Botánica 500ml",
    shortName: "Edición Regalo 500ml",
    subtitle: "Tónico 500ml en bolsa transparente floral de presentación",
    volumeLabel: "500 ml + Empaque Regalo",
    price: 14,
    badge: "Ideal para Regalar",
    badgeTone: "amber",
    description:
      "Un detalle lleno de intención y amor propio. Incluye el Tónico Capilar Fortalecedor de 500ml envuelto en su bolsa transparente decorada con pétalos y tarjeta oficial de la marca.",
    highlights: [
      "Tónico Capilar Fortalecedor Natural 500ml",
      "Bolsa transparente de presentación con detalle floral artesanal",
      "Tarjeta oficial DELICIA E COCO — «Sé Tú Mismo • Ef. 5:29»",
    ],
    image: "/images/deliz/edicion-regalo-1.webp",
    secondaryImage: "/images/deliz/editorial-bolsa.webp",
    idealFor: "Cumpleaños, Día de la Madre, detalles especiales y autocuidado",
  },
  {
    id: "duo-familiar",
    name: "Dúo Familiar & Ahorro (2×500ml o 500ml + Spray)",
    shortName: "Dúo Familiar & Ahorro",
    subtitle: "Ideal para compartir en casa o mantener continuidad del tratamiento",
    volumeLabel: "2 × 500 ml / Pack Continuidad",
    price: 18,
    compareAtPrice: 20,
    badge: "Mejor Valor",
    badgeTone: "botanical",
    description:
      "Pensado para familias que cuidan sus rizos y raíces juntas o para quienes desean completar un ciclo continuo de fortalecimiento y crecimiento ahorrando en cada pedido.",
    highlights: [
      "Ahorras $2 USD frente a la compra individual",
      "Opción 2×500ml o combinación 500ml + recarga/spray práctico",
      "Ideal para compartir en casa (adultos y niños) sin interrumpir el ritual",
    ],
    image: "/images/deliz/familia-rizos.webp",
    secondaryImage: "/images/deliz/hero-tonico.webp",
    idealFor: "Familias, melenas abundantes y tratamientos continuos de 60–90 días",
  },
];

export const HAIR_PROFILES: HairProfile[] = [
  {
    id: "caida-raiz-debil",
    label: "Caída & Raíz Débil",
    headline: "Refuerzo directo al folículo desde la primera semana",
    summary:
      "La hoja de guayaba rosada y el aceite de romero actúan sobre la raíz debilitada para disminuir la caída por estrés, postparto o quiebre.",
    recommendedFrequency: "1 a 2 veces al día (mañana y noche)",
    applicationTip:
      "Divide el cabello en secciones, atomiza directo en el cuero cabelludo y masajea 3 minutos con las yemas de los dedos.",
    recommendedOfferId: "duo-familiar",
    emoji: "🌿",
  },
  {
    id: "crecimiento-lento",
    label: "Crecimiento Lento",
    headline: "Activa la microcirculación y acelera nuevos brotes",
    summary:
      "La canela en rama junto al clavito de olor estimulan el riego sanguíneo en la raíz para impulsar un crecimiento constante y con mayor densidad.",
    recommendedFrequency: "Uso diario constante (sin enjuague)",
    applicationTip:
      "Aplica especialmente en entradas, coronilla y nuca sobre cuero cabelludo limpio o húmedo para potenciar la absorción.",
    recommendedOfferId: "tonico-500ml",
    emoji: "✨",
  },
  {
    id: "rizos-afro-seco",
    label: "Rizos / Afro Seco",
    headline: "Frescura botánica, volumen y brillo sin apelmazar",
    summary:
      "Revitaliza el cuero cabelludo entre lavados, aporta suavidad con esencia de naranja y mantiene los rizos con vitalidad y movimiento natural.",
    recommendedFrequency: "3 a 5 veces por semana o al refrescar rizos",
    applicationTip:
      "Rocía en la raíz y ligeramente de medios a puntas antes de tu crema o aceite sellador para mantener el cuero cabelludo fresco.",
    recommendedOfferId: "edicion-regalo",
    emoji: "➰",
  },
  {
    id: "infantil-sensible",
    label: "Cabello Infantil y Sensible",
    headline: "Fórmula botánica noble para toda la familia",
    summary:
      "Libre de químicos agresivos, ideal para fortalecer el cabello delicado en casa y cuidar el cuero cabelludo sensible con extracto de semilla de pomelo.",
    recommendedFrequency: "3 veces por semana (aplicación suave)",
    applicationTip:
      "Aplica una pequeña cantidad sobre el cuero cabelludo húmedo después del baño y realiza un masaje delicado. Solo uso externo.",
    recommendedOfferId: "duo-familiar",
    emoji: "💛",
  },
];

export const APPLICATION_STEPS: ApplicationStep[] = [
  {
    stepNumber: "01",
    title: "Agita y aplica directo en la raíz",
    subtitle: "Cuero cabelludo limpio o húmedo",
    description:
      "Agita suavemente el envase para mezclar los extractos botánicos y atomiza directamente sobre el cuero cabelludo separando por secciones.",
    duration: "30 segundos",
  },
  {
    stepNumber: "02",
    title: "Masajea suavemente con las yemas",
    subtitle: "Activa la microcirculación",
    description:
      "Realiza movimientos circulares suaves durante 2 a 3 minutos sin usar las uñas para estimular los folículos y favorecer la absorción.",
    duration: "2–3 minutos",
  },
  {
    stepNumber: "03",
    title: "Deja actuar sin enjuague",
    subtitle: "Uso externo constante",
    description:
      "No necesita retirarse. Su fórmula ligera se absorbe limpiamente dejando una fragancia fresca y botánica durante todo el día.",
    duration: "Sin enjuague",
  },
];

export const EDITORIAL_GALLERY: EditorialGalleryItem[] = [
  {
    id: "manifiesto",
    src: "/images/deliz/manifiesto-marca.webp",
    alt: "Mujer celebrando su cabello afro natural con el Tónico Capilar DELICIA E COCO",
    eyebrow: "Sé Tú Mismo • Efesios 5:29",
    caption: "Orgullo natural en cada hebra y en cada ritual de cuidado propio.",
    aspect: "square",
  },
  {
    id: "editorial-cesped",
    src: "/images/deliz/editorial-cesped.webp",
    alt: "Retrato editorial botánico rodeado de naturaleza celebrando rizos saludables",
    eyebrow: "Raíces Vivas",
    caption: "Conexión genuina con la naturaleza y la frescura del trópico.",
    aspect: "portrait",
  },
  {
    id: "editorial-naturaleza",
    src: "/images/deliz/editorial-naturaleza.webp",
    alt: "Sesión editorial DELICIA E COCO en entorno natural",
    eyebrow: "Esencia Botánica",
    caption: "Belleza auténtica que nace de un cuero cabelludo sano y fuerte.",
    aspect: "portrait",
  },
  {
    id: "editorial-bolsa",
    src: "/images/deliz/editorial-bolsa.webp",
    alt: "Presentación Edición Regalo Botánica de DELICIA E COCO en bolsa transparente con flores",
    eyebrow: "Edición Regalo",
    caption: "Hecho con dedicación artesanal, listo para regalar o consentirte.",
    aspect: "portrait",
  },
];
