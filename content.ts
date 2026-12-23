// Tout ce qui se modifie souvent est ici : coordonnées, tarifs, projets.

export const site = {
  name: "VignalDevIT",
  owner: "Brice Vignal",
  url: "https://www.bricevignal.com",
  // Adresse affichée sur le site : voir .env.example.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  // Formulaire Formspree qui reçoit les demandes (le même que sur l'ancien site).
  formUrl: "https://formspree.io/f/xknlojnw",
  // Profils publics, signalés à Google comme appartenant à la même personne.
  profiles: ["https://github.com/vignalbrice", "https://www.malt.fr/profile/bricevignal", "https://www.fiverr.com/bricevignal"],
  // Code de validation Google Search Console (méthode « balise HTML »), si besoin.
  googleVerification: "",
  siren: "899 224 950",
  siret: "899 224 950 00027",
  activity: "Programmation informatique (code APE 6201Z)",
  registration: "Inscrit au Registre national des entreprises depuis le 8 mai 2021",
  // À compléter avant la mise en ligne (obligatoire dans les mentions légales).
  address: "10 rue d'Aurion, 93110 Rosny-sous-Bois",
  phone: "07 81 61 27 31",
  host: "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (vercel.com)",
  // Ex. "TVA non applicable, art. 293 B du CGI", si c'est bien votre régime.
  vatNotice: "TVA non applicable, art. 293 B du CGI",
  // Photo : déposer le fichier dans public/ puis écrire "/portrait.jpg".
  portrait: "",
};

export const missing = [
  !site.email && "adresse e-mail (NEXT_PUBLIC_CONTACT_EMAIL)",
  !site.address && "adresse postale",
  !site.phone && "téléphone",
  !site.host && "hébergeur",
  !site.vatNotice && "mention de TVA",
].filter(Boolean) as string[];

export const plans = [
  {
    name: "Site vitrine",
    price: "390\u00a0€",
    featured: false,
    items: ["Jusqu'à 5 pages", "Version mobile", "Formulaire de contact", "Référencement de base"],
  },
  {
    name: "Boutique en ligne",
    price: "690\u00a0€",
    featured: true,
    items: ["Shopify ou WordPress", "10 produits intégrés", "Paiement et livraison réglés", "Une heure de prise en main"],
  },
  {
    name: "Application mobile",
    price: "1\u00a0900\u00a0€",
    featured: false,
    items: ["5 écrans, iPhone et Android", "Maquettes validées avec vous", "Comptes utilisateurs", "Publication sur les stores"],
  },
];

export const extras = [
  { name: "Site d'une page", price: "190\u00a0€" },
  { name: "Refonte de site", price: "dès 490\u00a0€" },
  { name: "Tunnel de vente", price: "dès 290\u00a0€" },
  { name: "Configurateur de produit", price: "dès 990\u00a0€" },
  { name: "Dépannage", price: "dès 40\u00a0€" },
  { name: "Maintenance", price: "19\u00a0€ par mois" },
];

export type Project = {
  name: string;
  text: string;
  // Couleurs de la vignette affichée tant qu'il n'y a pas de capture.
  bg: string;
  fg: string;
  image?: string; // ex. "/projets/deux.jpg" (format 16:9 conseillé)
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Frenchie Compagny",
    text: "Tunnel de vente et diagnostic capillaire",
    bg: "#E9E1D6",
    fg: "#33261B",
    image: "/projets/frenchie-compagny.jpg",
    url: "https://www.frenchie-compagny.fr",
  },
  { name: "DEUX", text: "Portfolio d'un duo créatif parisien", bg: "#FFC9AD", fg: "#4A1B05", image: "/projets/deux.jpg", url: "https://www.deux.website" },
  { name: "Au P'tit Gourmand", text: "Site d'un restaurant en Guadeloupe", bg: "#0C0D0C", fg: "#FFFFFF", image: "/projets/au-ptit-gourmand.jpg" },
  { name: "NovaAsso", text: "Application mobile avec encaissement sans contact", bg: "#D3DDD6", fg: "#17251C", image: "/projets/novaasso.jpg" },
];

export const projectTypes = [...plans.map((p) => p.name), ...extras.map((e) => e.name), "Autre projet"];
