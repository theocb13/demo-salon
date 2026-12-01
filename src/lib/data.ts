// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

export const salon = {
  name: "Maison Sève",
  tagline: "Coiffure & couleur",
  city: "Toulon",
  street: "12 rue de l'Exemple",
  postalCode: "83000",
  address: "12 rue de l'Exemple, 83000 Toulon",
  phone: "01 23 45 67 89",
  phoneHref: "tel:+33123456789",
  email: "contact@exemple.fr",
  founded: 2014,
  url: "https://demo-salon-pearl.vercel.app",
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
  equipeClemence: {
    src: u("photo-1559599101-f09722fb4948"),
    alt: "Coiffeuse souriante, ciseaux à la main",
    credit: "Adam Winger",
    page: "https://unsplash.com/photos/trois-femmes-tenant-des-ciseaux-et-une-brosse-fI-TKWjKYls",
  },
  equipeHugo: {
    src: u("photo-1553521041-d168abd31de3"),
    alt: "Coiffeur barbu tenant une paire de ciseaux",
    credit: "Eugene Chystiakov",
    page: "https://unsplash.com/photos/photo-de-mise-au-point-superficielle-dun-homme-tenant-des-ciseaux-taZSJ6xmt48",
  },
  equipeKarim: {
    src: u("photo-1599351431202-1e0f0137899a"),
    alt: "Barbier taillant une barbe au rasoir droit",
    credit: "Agustin Fernandez",
    page: "https://unsplash.com/photos/barbier-coupe-les-cheveux-au-rasoir-droit-1Pmp9uxK8X8",
  },
  miroirs: {
    src: u("photo-1600948836101-f9ffda59d250"),
    alt: "Fauteuils noirs face à des miroirs ronds",
    credit: "Greg Trowman",
    page: "https://unsplash.com/photos/fauteuils-de-salon-avec-miroirs-et-produits-jsuWg7IXx1k",
  },
  brushing: {
    src: u("photo-1580618672591-eb180b1a973f"),
    alt: "Brushing à la brosse ronde et au sèche-cheveux",
    credit: "Adam Winger",
    page: "https://unsplash.com/photos/coiffeur-seche-les-cheveux-dun-client-FkAZqQJTbXM",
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
  includes: string;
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
      { id: "f-coupe", name: "Coupe & brushing", duration: 60, price: 48, includes: "Diagnostic, shampoing soin, coupe, brushing et conseils de coiffage à la maison." },
      { id: "f-brushing", name: "Brushing seul", duration: 30, price: 28, includes: "Shampoing, soin démêlant et brushing lisse ou wavy." },
      { id: "f-chignon", name: "Chignon d'événement", duration: 60, price: 65, includes: "Essai photo envoyé la veille, chignon ou attache sur mesure, fixation longue tenue.", note: "Mariage & soirée" },
    ],
  },
  {
    id: "homme",
    label: "Homme",
    intro: "Coupes nettes aux ciseaux ou à la tondeuse, barbe taillée au rasoir.",
    photo: "coupeHomme",
    services: [
      { id: "h-coupe", name: "Coupe homme", duration: 30, price: 26, includes: "Shampoing, coupe ciseaux ou tondeuse, coiffage et contours nets." },
      { id: "h-barbe", name: "Coupe & barbe au rasoir", duration: 45, price: 36, includes: "Coupe, taille de barbe, serviette chaude et rasage des contours au rasoir droit." },
      { id: "h-enfant", name: "Coupe enfant (−12 ans)", duration: 30, price: 18, includes: "Coupe tranquille, sans chichi, avec le temps qu'il faut." },
    ],
  },
  {
    id: "couleur",
    label: "Couleur",
    intro: "Des couleurs naturelles et lumineuses, avec un diagnostic à chaque visite.",
    photo: "couleur",
    services: [
      { id: "c-racines", name: "Couleur racines", duration: 75, price: 52, includes: "Couleur sans ammoniaque sur les racines, patine, shampoing et séchage." },
      { id: "c-balayage", name: "Balayage naturel", duration: 150, price: 110, includes: "Diagnostic, balayage à main levée, patine sur mesure, soin et brushing.", note: "Le plus demandé" },
      { id: "c-gloss", name: "Gloss & patine", duration: 45, price: 35, includes: "Raviver un blond ou une couleur ternie, brillance immédiate." },
    ],
  },
  {
    id: "soins",
    label: "Soins",
    intro: "Des rituels pour réparer, nourrir et apaiser cheveux et cuir chevelu.",
    photo: "soins",
    services: [
      { id: "s-profond", name: "Soin profond réparateur", duration: 30, price: 25, includes: "Masque adapté à la fibre, temps de pose sous vapeur, massage." },
      { id: "s-cuir", name: "Rituel cuir chevelu", duration: 30, price: 30, includes: "Gommage doux, massage crânien de 15 minutes, lotion apaisante." },
    ],
  },
];

export const allServices = categories.flatMap((c) => c.services);
export const categoryOf = (serviceId: string) => categories.find((c) => c.services.some((s) => s.id === serviceId));

export const team = [
  {
    id: "clemence",
    name: "Clémence",
    role: "Fondatrice · coupe",
    level: "Directrice artistique",
    text: "Douze ans de métier, formée à Paris. Spécialiste des coupes faciles à coiffer au quotidien : elle coupe pour la façon dont vous vivez, pas pour la photo.",
    signature: "Le carré flou qui se coiffe aux doigts.",
    photo: "equipeClemence" as const,
  },
  {
    id: "hugo",
    name: "Hugo",
    role: "Coloriste",
    level: "Coloriste expert",
    text: "Balayages naturels et couleurs végétales. Il ne jure que par le diagnostic avant chaque couleur, et par la lumière du jour pour la juger.",
    signature: "Le blond « retour de vacances », sans démarcation.",
    photo: "equipeHugo" as const,
  },
  {
    id: "karim",
    name: "Karim",
    role: "Barbier",
    level: "Maître barbier",
    text: "Dégradés nets, tailles de barbe au rasoir et serviette chaude, comme à l'ancienne. Toujours une histoire à raconter pendant le rasage.",
    signature: "Le dégradé américain, finition au rasoir.",
    photo: "equipeKarim" as const,
  },
];

// Avis fictifs, pour la démonstration.
export const reviews = [
  { name: "Camille R.", text: "Enfin un salon où l'on prend le temps de m'écouter. Mon balayage vieillit magnifiquement.", service: "Balayage naturel · avec Hugo" },
  { name: "Julien M.", text: "Karim est un orfèvre de la barbe. Réservé en trente secondes, zéro attente sur place.", service: "Coupe & barbe · avec Karim" },
  { name: "Sophie L.", text: "Je ressors avec une coupe que je sais enfin coiffer seule. Je ne vais plus ailleurs.", service: "Coupe & brushing · avec Clémence" },
];

// Diagnostic : 3 questions, une recommandation.
export const quiz = [
  {
    q: "Vous venez pour…",
    options: [
      { id: "changer", label: "Changer de tête" },
      { id: "entretenir", label: "Entretenir ma coupe" },
      { id: "couleur", label: "De la couleur" },
      { id: "barbe", label: "La barbe" },
    ],
  },
  {
    q: "Vos cheveux sont plutôt…",
    options: [
      { id: "fins", label: "Fins" },
      { id: "epais", label: "Épais" },
      { id: "boucles", label: "Bouclés" },
      { id: "abimes", label: "Abîmés" },
    ],
  },
  {
    q: "Le matin, vous y passez…",
    options: [
      { id: "2", label: "2 minutes" },
      { id: "10", label: "10 minutes" },
      { id: "20", label: "J'aime coiffer" },
    ],
  },
] as const;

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
