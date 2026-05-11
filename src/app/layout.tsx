import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "DevFolio - Crea tu portfolio de developer en 10 segundos",
  description: "Conecta tu GitHub y obtén un portfolio profesional impresionante. Se actualiza solo, sin mantenimiento.",
  openGraph: {
    title: "DevFolio - Portfolio automático para developers",
    description: "Conecta tu GitHub y obtén un portfolio profesional en segundos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
