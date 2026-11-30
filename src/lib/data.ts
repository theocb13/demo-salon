// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

export const salon = {
  name: "Maison Sève",
  tagline: "Coiffure & couleur",
  city: "Toulon",
  address: "Adresse fictive — centre-ville, Toulon",
  phone: "04 00 00 00 00",
  phoneHref: "tel:+33400000000",
  email: "contact@exemple.fr",
};

// Photos libres de droits — Licence Unsplash (usage commercial autorisé, crédit apprécié).
const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  interieur: {
    src: u("photo-1633681926035-ec1ac984418a"),
    alt: "Intérieur lumineux d'un salon de coiffure",
    credit: "Benyamin Bohlouli",
    page: "https://unsplash.com/photos/_C-S7LqxHPw",
  },
  coupeFemme: {
    src: u("photo-1634480258143-ffb5e6df0029"),
    alt: "Coiffeur réalisant une coupe devant le miroir",
    credit: "Hair Spies",
    page: "https://unsplash.com/photos/cUglfI6MW6Q",
  },
  coupeHomme: {
    src: u("photo-1634480257305-7f4ca3582e6a"),
    alt: "Coupe homme réalisée par un coiffeur",
    credit: "Hair Spies",
    page: "https://unsplash.com/photos/ydd_DCROCTA",
  },
  couleur: {
    src: u("photo-1605980625982-b128a7e7fde2"),
    alt: "Cheveux châtains noués d'un ruban blanc",
    credit: "Lera Kogan",
    page: "https://unsplash.com/photos/B1B-53ZBgng",
  },
  soins: {
    src: u("photo-1595476108010-b4d1f102b1b1"),
    alt: "Coiffeuse réalisant un shampoing au bac",
    credit: "Adam Winger",
    page: "https://unsplash.com/photos/WDmvpGs2060",
  },
  coiffage: {
    src: u("photo-1672788694268-ecc234591d31"),
    alt: "Coiffeur en train de coiffer une cliente",
    credit: "Enis Yavuz",
    page: "https://unsplash.com/photos/Q8qVj2cTTnA",
  },
  espace: {
    src: u("photo-1634484144055-4f43f4a05a93"),
    alt: "Poste de coiffage avec fauteuil, étagères et sèche-cheveux",
    credit: "Hair Spies",
    page: "https://unsplash.com/photos/_MAu5RDnBnE",
  },
  fauteuil: {
    src: u("photo-1621645539688-b4b6a1c3699d"),
    alt: "Fauteuil de coiffure près de la vitrine",
    credit: "Joshua Lawrence",
    page: "https://unsplash.com/photos/cSb1Bm5ZAxk",
  },
  rasoir: {
    src: u("photo-1634484144058-fbe30f770ca1"),
    alt: "Rasoir et outils de barbier",
    credit: "Hair Spies",
    page: "https://unsplash.com/photos/P0llk_dL7DE",
  },
};

export type Service = {
  id: string;
  name: string;
  duration: number; // minutes
  price: number; // euros
  note?: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  intro: string;
  photo: keyof typeof photos;
  services: Service[];
};

export const categories: ServiceCategory[] = [
  {
    id: "femme",
    label: "Femme",
    intro: "Coupes sur mesure, pensées pour votre visage et votre quotidien.",
    photo: "coupeFemme",
    services: [
      { id: "f-coupe", name: "Coupe & brushing", duration: 60, price: 48 },
      { id: "f-brushing", name: "Brushing seul", duration: 30, price: 28 },
      { id: "f-chignon", name: "Chignon & coiffure d'événement", duration: 60, price: 65 },
    ],
  },
  {
    id: "homme",
    label: "Homme",
    intro: "Coupes nettes aux ciseaux ou à la tondeuse, barbe taillée au rasoir.",
    photo: "coupeHomme",
    services: [
      { id: "h-coupe", name: "Coupe homme", duration: 30, price: 26 },
      { id: "h-barbe", name: "Coupe + taille de barbe", duration: 45, price: 36 },
      { id: "h-enfant", name: "Coupe enfant (−12 ans)", duration: 30, price: 18 },
    ],
  },
  {
    id: "couleur",
    label: "Couleur",
    intro: "Des couleurs naturelles et lumineuses, avec un diagnostic à chaque visite.",
    photo: "couleur",
    services: [
      { id: "c-racines", name: "Couleur racines", duration: 75, price: 52 },
      { id: "c-balayage", name: "Balayage naturel", duration: 150, price: 110, note: "Diagnostic offert" },
      { id: "c-gloss", name: "Gloss & patine", duration: 45, price: 35 },
    ],
  },
  {
    id: "soins",
    label: "Soins",
    intro: "Des rituels pour réparer, nourrir et apaiser cheveux et cuir chevelu.",
    photo: "soins",
    services: [
      { id: "s-profond", name: "Soin profond réparateur", duration: 30, price: 25 },
      { id: "s-cuir", name: "Rituel cuir chevelu", duration: 30, price: 30 },
    ],
  },
];

export const allServices = categories.flatMap((c) => c.services);

// 0 = dimanche … 6 = samedi. null = fermé.
export const openingHours: { day: string; dow: number; hours: [string, string] | null }[] = [
  { day: "Lundi", dow: 1, hours: null },
  { day: "Mardi", dow: 2, hours: ["09:00", "19:00"] },
  { day: "Mercredi", dow: 3, hours: ["09:00", "19:00"] },
  { day: "Jeudi", dow: 4, hours: ["09:00", "20:00"] },
  { day: "Vendredi", dow: 5, hours: ["09:00", "20:00"] },
  { day: "Samedi", dow: 6, hours: ["08:30", "17:00"] },
  { day: "Dimanche", dow: 0, hours: null },
];
