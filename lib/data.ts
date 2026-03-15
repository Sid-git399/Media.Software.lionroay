// Lion Royal - Sample Data Structure

export interface Machine {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  shortDescription: string;
  image: string;
  gallery: string[];
  capacity: string;
  warranty: string;
  delivery: string;
  features: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  content: string;
  rating: number;
  image?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  machineId: string;
  machineName: string;
  duration: string;
  difficulty: "Facile" | "Moyen" | "Avancé";
  ingredients: string[];
  steps: string[];
  tips: string[];
  videoUrl?: string;
}

// Company Information
export const companyInfo = {
  name: "Lion Royal",
  tagline: "L'Excellence en Machines de Production",
  description: "Leader algérien dans la fabrication et la distribution de machines céramiques et de production industrielle. Qualité premium, garantie totale, accompagnement professionnel.",
  location: "Dar El Beïda, Alger, Algérie",
  phone: "0770 58 51 42",
  email: "lionroy4l@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/lionroy4l",
    facebook: "https://www.facebook.com/sarl.lionroy4l",
    tiktok: "https://www.tiktok.com/@lionroyal8",
  },
  serviceOptions: ["Enlèvement sur place", "Livraison nationale", "Installation sur site"],
  workingHours: {
    weekdays: "08:00 - 18:00",
    saturday: "08:00 - 14:00",
    sunday: "Fermé",
  },
};

// Sample Machines Data
export const machines: Machine[] = [
  {
    id: "1",
    name: "Machine à Crème Glacée Professionnelle LR-3000",
    slug: "machine-creme-glacee-lr-3000",
    category: "Glaces",
    price: 850000,
    description: "La machine à crème glacée LR-3000 est notre modèle phare, conçue pour les professionnels exigeants. Avec une capacité de production impressionnante et un système de refroidissement avancé, elle garantit une texture parfaite à chaque utilisation. Idéale pour les glaceries, restaurants et hôtels.",
    shortDescription: "Machine professionnelle haute capacité pour crème glacée artisanale",
    image: "/images/machines/ice-cream-machine-1.jpg",
    gallery: ["/images/machines/ice-cream-machine-1.jpg", "/images/machines/ice-cream-machine-2.jpg"],
    capacity: "30L/heure",
    warranty: "2 ans garantie complète",
    delivery: "Livraison gratuite en Algérie",
    features: ["Panneau de contrôle digital", "Refroidissement rapide", "Acier inoxydable 304", "Nettoyage automatique", "Économie d'énergie"],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "Machine à Gaufres Double LR-W200",
    slug: "machine-gaufres-lr-w200",
    category: "Pâtisserie",
    price: 125000,
    description: "La machine à gaufres double LR-W200 permet de produire deux gaufres simultanément avec une cuisson uniforme. Son thermostat précis et ses plaques antiadhésives garantissent des résultats professionnels constants.",
    shortDescription: "Double production de gaufres avec cuisson parfaite",
    image: "/images/machines/waffle-machine.jpg",
    gallery: ["/images/machines/waffle-machine.jpg"],
    capacity: "40 gaufres/heure",
    warranty: "1 an garantie",
    delivery: "Livraison 48h",
    features: ["Double plaques", "Thermostat réglable", "Revêtement antiadhésif", "Indicateur de cuisson"],
    isBestSeller: true,
  },
  {
    id: "3",
    name: "Machine à Barbe à Papa LR-CC100",
    slug: "machine-barbe-papa-lr-cc100",
    category: "Confiserie",
    price: 85000,
    description: "Créez des barbes à papa spectaculaires avec la LR-CC100. Cette machine professionnelle offre une production rapide et régulière, parfaite pour les événements, fêtes foraines et points de vente ambulants.",
    shortDescription: "Production rapide de barbe à papa pour événements",
    image: "/images/machines/cotton-candy-machine.jpg",
    gallery: ["/images/machines/cotton-candy-machine.jpg"],
    capacity: "60 portions/heure",
    warranty: "1 an garantie",
    delivery: "Livraison 72h",
    features: ["Cuve rotative haute vitesse", "Température contrôlée", "Design compact", "Facile à nettoyer"],
  },
  {
    id: "4",
    name: "Machine à Pop-corn Industrielle LR-P500",
    slug: "machine-popcorn-lr-p500",
    category: "Confiserie",
    price: 175000,
    description: "La machine à pop-corn LR-P500 est conçue pour une production intensive. Son système de chauffage optimisé assure un éclatement parfait des grains avec un minimum de perte.",
    shortDescription: "Production industrielle de pop-corn de qualité",
    image: "/images/machines/popcorn-machine.jpg",
    gallery: ["/images/machines/popcorn-machine.jpg"],
    capacity: "500g/cycle",
    warranty: "2 ans garantie",
    delivery: "Livraison gratuite",
    features: ["Grande capacité", "Vitrine éclairée", "Système anti-brûlure", "Bac de récupération"],
    isNew: true,
  },
  {
    id: "5",
    name: "Machine à Crêpes Professionnelle LR-CR400",
    slug: "machine-crepes-lr-cr400",
    category: "Pâtisserie",
    price: 145000,
    description: "La crêpière professionnelle LR-CR400 avec sa surface de cuisson extra-large permet de réaliser des crêpes parfaitement rondes et uniformes. Idéale pour les crêperies et restaurants.",
    shortDescription: "Crêpière professionnelle grande surface",
    image: "/images/machines/crepe-machine.jpg",
    gallery: ["/images/machines/crepe-machine.jpg"],
    capacity: "60 crêpes/heure",
    warranty: "1 an garantie",
    delivery: "Livraison 48h",
    features: ["Surface 40cm", "Thermostat précis", "Plaque fonte émaillée", "Racloir inclus"],
  },
  {
    id: "6",
    name: "Machine à Jus Extracteur LR-J800",
    slug: "machine-jus-lr-j800",
    category: "Boissons",
    price: 320000,
    description: "L'extracteur de jus professionnel LR-J800 préserve tous les nutriments grâce à sa technologie de pressage à froid. Parfait pour les bars à jus, hôtels et restaurants soucieux de la qualité.",
    shortDescription: "Extracteur de jus pressage à froid professionnel",
    image: "/images/machines/juice-machine.jpg",
    gallery: ["/images/machines/juice-machine.jpg"],
    capacity: "20L/heure",
    warranty: "2 ans garantie",
    delivery: "Livraison gratuite",
    features: ["Pressage à froid", "Faible oxydation", "Silencieux", "Nettoyage rapide"],
    isBestSeller: true,
  },
];

// Sample Testimonials Data
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Benali",
    role: "Propriétaire",
    company: "Glacier Royal Alger",
    location: "Alger Centre",
    content: "Depuis que nous avons investi dans les machines Lion Royal, notre production a doublé. La qualité est exceptionnelle et le service après-vente est irréprochable. Je recommande vivement!",
    rating: 5,
  },
  {
    id: "2",
    name: "Fatima Zohra Kaddour",
    role: "Gérante",
    company: "Pâtisserie Les Délices",
    location: "Oran",
    content: "La machine à gaufres LR-W200 a transformé notre activité. Nos clients adorent la qualité constante de nos gaufres. L'investissement a été rentabilisé en 3 mois!",
    rating: 5,
  },
  {
    id: "3",
    name: "Karim Messaoudi",
    role: "Directeur",
    company: "Hôtel Sofiane",
    location: "Constantine",
    content: "Nous avons équipé tout notre restaurant avec les machines Lion Royal. Formation complète fournie, machines fiables, et un support technique toujours disponible.",
    rating: 5,
  },
  {
    id: "4",
    name: "Yasmina Boudiaf",
    role: "Entrepreneure",
    company: "Sweet Events DZ",
    location: "Sétif",
    content: "Pour notre activité événementielle, la fiabilité est cruciale. Les machines Lion Royal ne nous ont jamais laissé tomber, même lors des événements les plus intenses.",
    rating: 5,
  },
  {
    id: "5",
    name: "Mohamed Larbi",
    role: "Chef Pâtissier",
    company: "Restaurant Le Panorama",
    location: "Annaba",
    content: "En 20 ans de métier, c'est la meilleure machine à crème glacée que j'ai utilisée. La texture obtenue est incomparable. Bravo Lion Royal!",
    rating: 5,
  },
];

// Sample FAQs Data
export const faqs: FAQ[] = [
  {
    id: "1",
    question: "Quelle est la durée de garantie des machines Lion Royal?",
    answer: "Toutes nos machines sont garanties entre 1 et 2 ans selon le modèle. Cette garantie couvre les pièces et la main d'œuvre. Nous offrons également une extension de garantie optionnelle.",
    category: "Garantie",
  },
  {
    id: "2",
    question: "Proposez-vous une formation pour l'utilisation des machines?",
    answer: "Oui, nous offrons une formation complète gratuite à l'achat de chaque machine. Notre équipe technique vous accompagne sur site pour vous former à l'utilisation optimale de votre équipement.",
    category: "Formation",
  },
  {
    id: "3",
    question: "Quels sont les délais de livraison?",
    answer: "Les délais varient selon le modèle et votre localisation. En général, comptez 48h à 72h pour Alger et environs, et 5 à 7 jours ouvrables pour le reste du territoire national.",
    category: "Livraison",
  },
  {
    id: "4",
    question: "Comment fonctionne le service après-vente?",
    answer: "Notre service après-vente est disponible 6j/7. Contactez-nous par téléphone ou WhatsApp. Nous intervenons rapidement avec des techniciens qualifiés et disposons d'un stock complet de pièces de rechange.",
    category: "SAV",
  },
  {
    id: "5",
    question: "Peut-on commander en gros pour plusieurs points de vente?",
    answer: "Absolument! Nous proposons des tarifs préférentiels pour les commandes en gros. Contactez notre équipe commerciale pour obtenir un devis personnalisé adapté à vos besoins.",
    category: "Vente en gros",
  },
  {
    id: "6",
    question: "Les machines sont-elles conformes aux normes algériennes?",
    answer: "Oui, toutes nos machines sont certifiées et conformes aux normes algériennes et internationales de sécurité alimentaire. Nous fournissons tous les certificats nécessaires.",
    category: "Normes",
  },
  {
    id: "7",
    question: "Proposez-vous des facilités de paiement?",
    answer: "Oui, nous offrons plusieurs options de paiement: comptant, paiement échelonné, et crédit professionnel en partenariat avec des banques locales. Contactez-nous pour discuter de la meilleure option.",
    category: "Paiement",
  },
  {
    id: "8",
    question: "Où puis-je voir les machines avant d'acheter?",
    answer: "Vous pouvez visiter notre showroom à Dar El Beïda, Alger. Toutes nos machines sont exposées et vous pouvez assister à des démonstrations. Prenez rendez-vous pour une visite personnalisée.",
    category: "Showroom",
  },
];

// Sample Recipes Data
export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Crème Glacée Vanille Traditionnelle",
    slug: "creme-glacee-vanille-traditionnelle",
    description: "Recette classique de crème glacée à la vanille de Madagascar, onctueuse et savoureuse.",
    image: "/images/recipes/vanilla-ice-cream.jpg",
    machineId: "1",
    machineName: "Machine à Crème Glacée LR-3000",
    duration: "45 minutes",
    difficulty: "Facile",
    ingredients: [
      "1L de lait entier frais",
      "500ml de crème fraîche",
      "200g de sucre",
      "6 jaunes d'œufs",
      "2 gousses de vanille de Madagascar",
    ],
    steps: [
      "Fendre les gousses de vanille et gratter les graines",
      "Chauffer le lait avec les gousses et graines de vanille",
      "Blanchir les jaunes avec le sucre",
      "Incorporer le lait chaud progressivement",
      "Cuire la crème anglaise à 85°C",
      "Laisser refroidir puis ajouter la crème fraîche",
      "Verser dans la machine LR-3000",
      "Turbiner pendant 25-30 minutes",
    ],
    tips: [
      "Utilisez du lait très frais pour une meilleure texture",
      "Ne dépassez pas 85°C pour éviter de cuire les œufs",
      "Laissez maturer 24h au frigo avant de turbiner pour plus de saveur",
    ],
  },
  {
    id: "2",
    title: "Gaufres Liégeoises Croustillantes",
    slug: "gaufres-liegeoises-croustillantes",
    description: "Gaufres authentiques avec perles de sucre caramélisées, dorées à la perfection.",
    image: "/images/recipes/liege-waffles.jpg",
    machineId: "2",
    machineName: "Machine à Gaufres LR-W200",
    duration: "2 heures (repos inclus)",
    difficulty: "Moyen",
    ingredients: [
      "500g de farine",
      "250g de beurre",
      "3 œufs",
      "15g de levure fraîche",
      "100ml de lait tiède",
      "200g de sucre perlé",
      "1 pincée de sel",
      "1 cuillère à café d'extrait de vanille",
    ],
    steps: [
      "Dissoudre la levure dans le lait tiède",
      "Mélanger farine, sel et œufs",
      "Incorporer le beurre fondu et le lait",
      "Pétrir jusqu'à obtenir une pâte souple",
      "Laisser lever 1h30 à température ambiante",
      "Incorporer délicatement le sucre perlé",
      "Préchauffer la machine LR-W200 à 180°C",
      "Cuire 4-5 minutes jusqu'à coloration dorée",
    ],
    tips: [
      "Le sucre perlé se caramélise mieux quand la pâte est bien reposée",
      "Ne pas trop charger le gaufrier pour éviter les débordements",
      "Servir immédiatement pour un maximum de croustillant",
    ],
  },
  {
    id: "3",
    title: "Crêpes Fines Bretonnes",
    slug: "crepes-fines-bretonnes",
    description: "Crêpes légères et dentellées, parfaites pour les garnitures sucrées ou salées.",
    image: "/images/recipes/french-crepes.jpg",
    machineId: "5",
    machineName: "Machine à Crêpes LR-CR400",
    duration: "30 minutes",
    difficulty: "Facile",
    ingredients: [
      "250g de farine",
      "4 œufs",
      "500ml de lait",
      "50g de beurre fondu",
      "1 pincée de sel",
      "2 cuillères à soupe de sucre (pour crêpes sucrées)",
    ],
    steps: [
      "Tamiser la farine dans un saladier",
      "Creuser un puits et ajouter les œufs",
      "Incorporer le lait progressivement en fouettant",
      "Ajouter le beurre fondu et le sel",
      "Laisser reposer 30 minutes",
      "Préchauffer la crêpière LR-CR400 à 200°C",
      "Verser une louche de pâte et étaler",
      "Cuire 1-2 minutes de chaque côté",
    ],
    tips: [
      "La pâte doit avoir la consistance d'une crème liquide",
      "Huilez légèrement la plaque entre chaque crêpe",
      "Empilez les crêpes sous un torchon pour les garder moelleuses",
    ],
  },
];

// Navigation items
export const navigationItems = [
  { label: "Accueil", href: "/" },
  { label: "Machines", href: "/machines" },
  { label: "Recettes", href: "/recettes" },
  { label: "Formation", href: "/formation" },
  { label: "Service Après-Vente", href: "/sav" },
  { label: "Contact", href: "/contact" },
];

// Feature highlights for homepage
export const features = [
  {
    icon: "Shield",
    title: "Garantie Totale",
    description: "Jusqu'à 2 ans de garantie sur toutes nos machines avec pièces et main d'œuvre incluses.",
  },
  {
    icon: "Wrench",
    title: "Service Après-Vente",
    description: "Équipe technique disponible 6j/7 pour l'entretien et les réparations rapides.",
  },
  {
    icon: "GraduationCap",
    title: "Formation Gratuite",
    description: "Formation complète à l'utilisation de votre machine incluse avec chaque achat.",
  },
  {
    icon: "BookOpen",
    title: "Recettes Exclusives",
    description: "Accès à notre bibliothèque de recettes professionnelles pour maximiser votre production.",
  },
];

// Statistics
export const statistics = [
  { value: "500+", label: "Machines Vendues" },
  { value: "15+", label: "Années d'Expérience" },
  { value: "48", label: "Wilayas Couvertes" },
  { value: "98%", label: "Clients Satisfaits" },
];

// Categories
export const categories = [
  { id: "all", label: "Toutes" },
  { id: "glaces", label: "Glaces" },
  { id: "patisserie", label: "Pâtisserie" },
  { id: "confiserie", label: "Confiserie" },
  { id: "boissons", label: "Boissons" },
];
