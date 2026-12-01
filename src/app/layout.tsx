import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { photos, salon } from "@/lib/data";

// Polices auto-hébergées et préchargées : Bodoni Moda (titres, contraste « magazine ») et Manrope (texte).
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});
const bodoni = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-italic.woff2", style: "italic" },
  ],
  variable: "--font-bodoni",
  weight: "400 900",
  display: "swap",
  fallback: ["Didot", "Georgia", "serif"],
});

const title = "Maison Sève — Salon de coiffure à Toulon (site de démonstration)";
const description =
  "Coupe, couleur, barbe et soins, réservation en ligne 24 h/24. Démo de site vitrine pour un salon de coiffure fictif, réalisée par Théo, développeur web freelance.";

export const metadata: Metadata = {
  metadataBase: new URL(salon.url),
  title,
  description,
  applicationName: salon.name,
  authors: [{ name: "Théo" }],
  creator: "Théo",
  keywords: ["salon de coiffure", "coiffeur Toulon", "balayage", "barbier", "site vitrine", "démo", "développeur freelance"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${salon.name} (démo)`,
    title,
    description,
    images: [{ url: `${photos.interieur.src}?w=1200&h=630&fit=crop&q=70&auto=format`, width: 1200, height: 630, alt: photos.interieur.alt }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#efebe4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${manrope.variable} ${bodoni.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
