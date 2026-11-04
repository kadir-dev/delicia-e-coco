import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELICIA E COCO | Cosmética Natural • Sé Tú Mismo (Ef. 5:29)",
  description:
    "Celebra la naturaleza de tu cabello con rituales botánicos prensados en frío de Coco Virgen, Almendra Dulce, Romero Botánico y Argán Dorado. Libres de sal y parabenos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#FBF7F2] text-[#1E140E] selection:bg-[#F2B84B]/40 selection:text-[#1E140E]">
        {children}
      </body>
    </html>
  );
}
