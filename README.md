# Maison Sève · salon de coiffure (démo)

Site vitrine pour un salon de coiffure, avec prise de rendez-vous en ligne.

**[Voir le site en ligne](https://demo-salon-pearl.vercel.app)**

![Aperçu du site](docs/apercu.png)

> Site de démonstration : « Maison Sève » est une entreprise fictive. L'adresse et le téléphone sont faux, et aucun rendez-vous n'est réellement enregistré.

## Fonctionnalités

- **Prise de rendez-vous en 4 étapes** : prestation, date, horaire, coordonnées, avec récapitulatif et créneaux complets simulés
- **Statut « Ouvert / Fermé » en direct**, à l'heure de Paris, avec la prochaine ouverture
- Prestations et tarifs par catégorie, générés depuis un seul fichier de données
- Galerie, horaires, contact cliquable (téléphone, email), mentions légales
- Responsive (mobile d'abord) et accessible : navigation au clavier, contrastes, `prefers-reduced-motion`

## Performance

Lighthouse mobile : **100** en performance, accessibilité, bonnes pratiques et SEO.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, pages statiques) et React 19
- TypeScript
- Tailwind CSS 4
- Polices auto-hébergées (Fontsource), photos servies par le CDN d'Unsplash
- Hébergement sur [Vercel](https://vercel.com), redéployé à chaque push sur `main`

## Lancer en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/theocb13/demo-salon.git
cd demo-salon
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Pour la version de production : `npm run build` puis `npm start`.

## Structure

| Fichier | Contenu |
| --- | --- |
| `src/lib/data.ts` | Textes, prestations, tarifs, horaires, coordonnées, photos |
| `src/app/page.tsx` | Page d'accueil |
| `src/components/Booking.tsx` | Module de prise de rendez-vous |
| `src/components/OpenStatus.tsx` | Statut ouvert / fermé en direct |
| `src/app/globals.css` | Couleurs et polices (bloc `@theme`) |

## Crédits

Photos : [Unsplash](https://unsplash.com) (licence Unsplash). Les photographes sont crédités dans le pied de page du site.

## Auteur

Conçu et développé par **Théo**, développeur web freelance à Marseille : [https://theo-dev-silk.vercel.app](https://theo-dev-silk.vercel.app).
