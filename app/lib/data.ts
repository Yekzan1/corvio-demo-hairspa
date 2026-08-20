// Données réelles Hair Spa (récupérées sur Planity)

export const KOREAN_STEPS = [
  "Diagnostic du cuir chevelu",
  "Brossage & stimulation",
  "Exfoliation douce",
  "Nettoyage Hydro-Scalp",
  "Scrubber ultrasonique",
  "Vapeur chaude",
  "Shampoing personnalisé",
  "Application des actifs (aloe vera, protéines riz/soie)",
  "Infusion des actifs",
  "Massage crânien profond",
  "Cascade d'eau relaxante",
  "Soin des longueurs",
  "Brushing & coiffage",
  "Conseils après-soin personnalisés",
];

export const TEAM = [
  { initial: "C", name: "Charline", role: "Experte head spa" },
  { initial: "M", name: "Mounia", role: "Experte soins & lissage" },
  { initial: "I", name: "Ines", role: "Experte couleur & balayage" },
  { initial: "M", name: "Mallaury", role: "Experte coiffage & beauté" },
];

export const REVIEWS = [
  {
    text: "Salon très moderne, filles très attentionnées et conseillent bien.",
    name: "Cliente Planity",
    date: "Avis vérifié",
  },
  {
    text: "Super moment de relaxation grâce à ce head spa. Douceur et calme garantis.",
    name: "Cliente Planity",
    date: "Avis vérifié",
  },
  {
    text: "Parfait ! Très gentilles ! Agréable ! Et surtout très efficace.",
    name: "Cliente Planity",
    date: "Avis vérifié",
  },
];

export type ServiceItem = {
  name: string;
  desc?: string;
  duration: string;
  price: string;
  badge?: "SIGNATURE" | "EXCLUSIF";
};

export type ServiceCategory = {
  key: string;
  label: string;
  items: ServiceItem[];
};

export const SERVICES: ServiceCategory[] = [
  {
    key: "coreen",
    label: "Head Spa Coréen — 14 étapes",
    items: [
      {
        name: "Head Spa Coréen Solo",
        desc: "Le protocole signature en 14 étapes, du diagnostic à la cascade d'eau.",
        duration: "1h30",
        price: "200€",
        badge: "SIGNATURE",
      },
      {
        name: "Head Spa Coréen + Japonais",
        desc: "L'expérience complète, deux traditions de soin réunies.",
        duration: "2h30",
        price: "330€",
      },
      {
        name: "Head Spa Coréen + Japonais 30 min",
        desc: "Le rituel coréen prolongé d'une parenthèse japonaise.",
        duration: "2h",
        price: "280€",
      },
    ],
  },
  {
    key: "solo",
    label: "Head Spa Solo — femmes & enfants",
    items: [
      { name: "Essentiel", desc: "Le soin du cuir chevelu fondamental.", duration: "1h05", price: "100€" },
      { name: "Intense", desc: "Avec modelage du visage.", duration: "1h25", price: "140€" },
      { name: "Prestige", desc: "Avec bras, épaules et nuque.", duration: "1h50", price: "180€" },
    ],
  },
  {
    key: "duo",
    label: "Head Spa Duo — dans la même pièce",
    items: [
      { name: "Essentiel Duo", desc: "Le soin partagé à deux, côte à côte.", duration: "1h05", price: "200€", badge: "EXCLUSIF" },
      { name: "Intense Duo", desc: "Modelage du visage pour vous deux.", duration: "1h25", price: "280€" },
      { name: "Prestige Duo", desc: "L'expérience complète à deux.", duration: "1h55", price: "360€" },
    ],
  },
  {
    key: "lissage",
    label: "Lissage Indien",
    items: [
      { name: "Cheveux courts", duration: "2h10", price: "170€" },
      { name: "Cheveux mi-longs", duration: "2h30", price: "200€" },
      { name: "Cheveux longs", duration: "3h", price: "230€" },
    ],
  },
  {
    key: "cryo",
    label: "Cryothérapie capillaire",
    items: [
      { name: "Cheveux courts", duration: "1h30", price: "100€" },
      { name: "Cheveux mi-longs", duration: "1h40", price: "120€" },
      { name: "Cheveux longs", duration: "2h", price: "150€" },
    ],
  },
  {
    key: "botox",
    label: "Botox capillaire",
    items: [
      { name: "Cheveux courts", duration: "1h30", price: "80€" },
      { name: "Cheveux mi-longs", duration: "1h40", price: "90€" },
      { name: "Cheveux longs", duration: "2h", price: "100€" },
    ],
  },
  {
    key: "balayage",
    label: "Balayage · Ombré · Babylights",
    items: [
      { name: "Cheveux courts", duration: "2h40", price: "180€" },
      { name: "Cheveux mi-longs", duration: "3h", price: "220€" },
      { name: "Cheveux longs", duration: "3h20", price: "260€" },
    ],
  },
  {
    key: "couleur",
    label: "Couleur complète",
    items: [
      { name: "Cheveux courts", duration: "1h40", price: "90€" },
      { name: "Cheveux mi-longs", duration: "1h45", price: "100€" },
      { name: "Cheveux longs", duration: "1h55", price: "120€" },
    ],
  },
  {
    key: "extensions",
    label: "Extensions adhésives",
    items: [
      { name: "50 cm", duration: "40 min", price: "390€" },
      { name: "63 cm — extra long", duration: "40 min", price: "530€" },
      { name: "Dépose", duration: "30 min", price: "70€" },
    ],
  },
  {
    key: "coupe",
    label: "Coupe & brushing",
    items: [
      { name: "Cheveux courts", duration: "40 min", price: "40€" },
      { name: "Cheveux mi-longs", duration: "45 min", price: "50€" },
      { name: "Cheveux longs", duration: "50 min", price: "60€" },
      { name: "Brushing seul — promo", duration: "50 min", price: "30€" },
    ],
  },
  {
    key: "evenement",
    label: "Coiffure & maquillage événement",
    items: [
      { name: "Coiffure événement", duration: "45 min", price: "70€" },
      { name: "Maquillage événement", duration: "45 min", price: "80€" },
      { name: "Cours d'automaquillage — débutant", duration: "2h30", price: "180€" },
    ],
  },
  {
    key: "abonnement",
    label: "Abonnement brushing",
    items: [
      { name: "Mensuel — 4 séances", desc: "Soit 25€ la séance.", duration: "/ mois", price: "100€" },
      { name: "Trimestriel — 12 séances", desc: "Soit 21€ la séance.", duration: "/ trim.", price: "260€" },
    ],
  },
  {
    key: "mariage",
    label: "Mariage",
    items: [
      { name: "Prestation mariage", desc: "Service mobile disponible — déplacement possible.", duration: "Sur devis", price: "Sur devis" },
    ],
  },
];

// Liste à plat pour les <select> des formulaires
export const SERVICE_OPTIONS = SERVICES.flatMap((cat) =>
  cat.items.map((it) => `${cat.label} — ${it.name}`)
);
