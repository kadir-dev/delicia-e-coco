import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://deliciaecoco.com";
const SITE_TITLE =
  "DELICIA E COCO | Tónico Capilar Fortalecedor Natural — Sé Tú Mismo";
const SITE_DESCRIPTION =
  "Tónico capilar 100% natural con hojas de guayaba rosada, canela en rama, clavito de olor, aceite de romero, semilla de pomelo y naranja. Fortalece la raíz, frena la caída y estimula el crecimiento en Panamá.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Delicia E Coco",
    "tónico capilar natural",
    "hoja de guayaba rosada cabello",
    "tónico anticaída Panamá",
    "crecimiento capilar natural",
    "cosmética natural Panamá",
    "aceite de romero cabello",
  ],
  openGraph: {
    type: "website",
    locale: "es_PA",
    siteName: "DELICIA E COCO",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/deliz/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "DELICIA E COCO — Tónico Capilar Fortalecedor Natural 500ml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/deliz/og-cover.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DELICIA E COCO",
      alternateName: "DELICIA E COCO Cosmética Natural",
      slogan: "Sé Tú Mismo — Efesios 5:29",
      url: SITE_URL,
      logo: `${SITE_URL}/images/deliz/logo-oficial.webp`,
      telephone: "+507 6879-9849",
      sameAs: [
        "https://www.instagram.com/delicia_ecoco",
        "https://www.tiktok.com/@delicia_ecoco",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+507-6879-9849",
        contactType: "sales",
        areaServed: "PA",
        availableLanguage: ["Spanish"],
      },
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#tonico-capilar-500ml`,
      name: "Tónico Capilar Fortalecedor Natural 500ml",
      description: SITE_DESCRIPTION,
      sku: "tonico-500ml",
      image: [
        `${SITE_URL}/images/deliz/producto-tonico-500ml.webp`,
        `${SITE_URL}/images/deliz/hero-tonico.webp`,
      ],
      brand: {
        "@type": "Brand",
        name: "DELICIA E COCO",
      },
      offers: {
        "@type": "Offer",
        price: "10.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: SITE_URL,
        seller: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-cream text-espresso selection:bg-terracotta/15 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
