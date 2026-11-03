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
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HATOR • Delicia E Coco | Cosmética Natural Capilar de Lujo",
  description:
    "Sé una Diosa de tu belleza natural. Descubre nuestros kits capilares botánicos de Almendra, Coco, Romero y Argán.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-[#0D0A08] text-[#F4E9DF] selection:bg-amber-500/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
