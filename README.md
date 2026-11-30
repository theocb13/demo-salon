# Démo — Site vitrine salon de coiffure (Next.js)

Site de démonstration pour le portfolio de Théo.dev. **Entreprise fictive** : « Maison Sève » n'existe pas.

## Ce que montre la démo

- Site vitrine une page, responsive (mobile d'abord), avec de vraies photos libres de droits
- **Statut « Ouvert / Fermé » en direct** (heure de Paris, prochaine ouverture)
- Prestations et tarifs générés depuis un seul fichier de données
- **Prise de rendez-vous en ligne** en 4 étapes : prestation → date → horaire → coordonnées, avec récapitulatif et créneaux complets simulés
- Horaires d'ouverture, contact cliquable (téléphone, email)
- Accessibilité : navigation clavier, libellés, contrastes, `prefers-reduced-motion`
- Bandeau et pied de page « entreprise fictive », `noindex` pour ne pas apparaître dans Google

## Photos

Toutes les photos viennent d'**Unsplash** (licence Unsplash : usage commercial gratuit, crédit apprécié). Elles sont chargées depuis le CDN d'Unsplash à la bonne taille (`src/lib/unsplash-loader.ts`). Les crédits des photographes sont dans le pied de page.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000

## Mettre en ligne sur Vercel

1. Pousse le dossier sur un dépôt GitHub.
2. Sur vercel.com, « Add New → Project », importe le dépôt et clique sur Deploy (aucun réglage à changer).
3. Récupère l'URL `…vercel.app` pour ton portfolio, puis lance PageSpeed Insights dessus pour le score mobile.

## Adapter pour un vrai client

- **Textes, prestations, horaires, coordonnées** : `src/lib/data.ts`
- **Couleurs et polices** : `src/app/globals.css` (bloc `@theme`)
- **Photos** : objet `photos` dans `src/lib/data.ts`. Pour un vrai client, utilise ses propres photos (dans `public/`, et retire le loader personnalisé dans `next.config.ts`).
- **Réservation réelle** : la démo n'envoie rien. Pour un client, brancher un outil de réservation (Planity, Calendly…) ou une route API + envoi d'email/SMS.
- **SEO** : retirer `robots: { index: false }` dans `src/app/layout.tsx` et ajouter les données structurées `HairSalon` (schema.org).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · polices Fraunces et Inter (Fontsource, sans appel à Google Fonts)
