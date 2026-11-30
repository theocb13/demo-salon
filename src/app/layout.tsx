import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Sève — Salon de coiffure à Toulon (démo)",
  description:
    "Démo de site vitrine pour un salon de coiffure : prestations, tarifs et prise de rendez-vous en ligne. Entreprise fictive.",
  // Démo d'une entreprise fictive : on évite qu'elle apparaisse dans Google.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
