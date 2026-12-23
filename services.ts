// Une entrée = une page du site, présente automatiquement dans le sitemap et les liens internes.
// Les prix viennent de content.ts : les modifier là-bas suffit.
import { extras, plans } from "./content";

const priceOf = (name: string) => {
  const plan = plans.find((p) => p.name === name);
  const extra = extras.find((e) => e.name === name);
  if (!plan && !extra) throw new Error(`Tarif introuvable : ${name}`);
  return (plan?.price ?? extra!.price).replace(/^dès /, "");
};

export type Service = {
  slug: string;
  /** Libellé court, pour les liens. */
  label: string;
  /** Nom de la formule dans content.ts : donne le prix et présélectionne le formulaire. */
  offer: string;
  price: string;
  title: string;
  description: string;
  h1: [string, string];
  intro: string;
  included: { title: string; items: string[] };
  sections: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Noms des projets de content.ts à montrer. */
  projects: string[];
  related: string[];
  updated: string;
};

const page = (s: Omit<Service, "price">): Service => ({ ...s, price: priceOf(s.offer) });

const vitrine = priceOf("Site vitrine");
const onePage = priceOf("Site d'une page");
const boutique = priceOf("Boutique en ligne");
const app = priceOf("Application mobile");
const refonte = priceOf("Refonte de site");
const tunnel = priceOf("Tunnel de vente");
const trois = priceOf("Configurateur de produit");
const updated = "2026-12-23";

export const services: Service[] = [
  page({
    slug: "creation-site-vitrine",
    label: "Création de site vitrine",
    offer: "Site vitrine",
    title: `Création de site vitrine dès ${vitrine}`,
    description: `Site vitrine jusqu'à 5 pages dès ${vitrine}, ou une page à ${onePage}. Conçu pour le mobile et pour Google, par un développeur freelance. Devis gratuit.`,
    h1: ["Création de site vitrine,", `dès ${vitrine}.`],
    intro:
      "Un site vitrine sert à trois choses : être trouvé, donner confiance et recevoir des demandes. Je conçois le vôtre autour de votre activité, avec une maquette que vous validez avant le développement.",
    included: {
      title: "Ce que comprend le site",
      items: [
        "Jusqu'à 5 pages : accueil, services, réalisations, à propos, contact",
        "Une mise en page pensée d'abord pour le téléphone",
        "Un formulaire de contact relié à votre e-mail",
        "Titres, descriptions et sitemap prêts pour Google",
        "La mise en ligne sur votre nom de domaine",
      ],
    },
    sections: [
      {
        title: "Pour quelles activités ?",
        text: "Restaurants, artisans, salons, associations, indépendants : tous ceux dont les clients cherchent d'abord une adresse, des horaires, des photos et un moyen de les joindre. Un restaurant aura surtout besoin de sa carte et de ses horaires, un artisan de ses réalisations et de sa zone d'intervention.",
      },
      {
        title: "Une page ou cinq ?",
        text: `Une seule page à ${onePage} suffit pour une activité simple ou un lancement. Dès que vous proposez plusieurs services, mieux vaut une page pour chacun : vos visiteurs s'y retrouvent, et Google peut présenter la bonne page à la bonne recherche.`,
      },
      {
        title: "Ce qui fait varier le prix",
        text: "Le nombre de pages, la rédaction des textes, une réservation en ligne, un blog ou plusieurs langues. Tout est chiffré dans le devis, avant de commencer.",
      },
    ],
    faq: [
      { q: "Que dois-je fournir ?", a: "Votre logo si vous en avez un, vos photos, vos coordonnées et quelques phrases sur votre activité. Je m'occupe de l'organisation des pages." },
      { q: "Le nom de domaine et l'hébergement sont-ils compris ?", a: "Ils se règlent directement auprès du fournisseur et restent à votre nom. Je vous aide à les choisir et je fais la configuration." },
      { q: "Pourrai-je modifier le site moi-même ?", a: "Oui, si vous le demandez au départ : je choisis alors un outil que vous pourrez utiliser seul, comme WordPress. Sinon, la maintenance mensuelle couvre les petites retouches." },
      { q: "Mon site apparaîtra-t-il en premier sur Google ?", a: "Personne ne peut le garantir. Je livre un site rapide, bien structuré et lisible par Google. La position dépend ensuite de la concurrence, de vos contenus et de vos avis." },
    ],
    projects: ["Au P'tit Gourmand", "DEUX"],
    related: ["refonte-site-internet", "creation-boutique-en-ligne", "developpeur-web-rosny-sous-bois"],
    updated,
  }),
  page({
    slug: "creation-boutique-en-ligne",
    label: "Création de boutique en ligne",
    offer: "Boutique en ligne",
    title: `Création de boutique en ligne dès ${boutique}`,
    description: `Boutique Shopify ou WordPress dès ${boutique} : 10 produits intégrés, paiement et livraison réglés, prise en main avec vous. Devis gratuit.`,
    h1: ["Création de boutique en ligne,", `dès ${boutique}.`],
    intro:
      "Une boutique prête à encaisser, sur Shopify ou WordPress. Je règle la partie technique, puis nous passons une heure ensemble pour que vous sachiez ajouter un produit et traiter une commande.",
    included: {
      title: "Ce que comprend la boutique",
      items: [
        "L'installation et un thème à vos couleurs",
        "10 produits intégrés, avec photos, prix et variantes",
        "Le paiement par carte et les frais de livraison",
        "Les pages indispensables : contact, livraison, retours",
        "Une heure de prise en main avec vous",
      ],
    },
    sections: [
      {
        title: "Shopify ou WordPress ?",
        text: "Shopify est le plus simple au quotidien : l'hébergement et les mises à jour sont gérés, contre un abonnement mensuel. WordPress, avec WooCommerce, évite cet abonnement et se personnalise davantage, mais demande un hébergement et un entretien. Je vous conseille selon votre catalogue et le temps que vous voulez y passer.",
      },
      {
        title: "Bien démarrer avec peu de produits",
        text: "Dix fiches soignées valent mieux que cent fiches vides. De bonnes photos, une description qui répond aux vraies questions, un prix et un délai de livraison clairs : c'est ce qui décide un visiteur à commander.",
      },
      {
        title: "Ce qui fait varier le prix",
        text: "Le nombre de produits, les modes de livraison, la reprise d'une boutique existante, ou des fonctions en plus comme un diagnostic qui guide l'acheteur vers le bon produit.",
      },
    ],
    faq: [
      { q: "Quels frais prévoir en plus ?", a: "L'abonnement Shopify ou l'hébergement WordPress, le nom de domaine, les éventuelles applications payantes et la commission sur chaque paiement. Je vous les indique dans le devis." },
      { q: "Qui rédige les conditions générales de vente ?", a: "Elles relèvent de votre responsabilité. Je crée les pages et les liens, vous fournissez les textes ou les faites rédiger par un professionnel." },
      { q: "Puis-je ajouter mes produits moi-même ?", a: "Oui, c'est l'objet de la prise en main. Je peux aussi intégrer le reste de votre catalogue, sur devis." },
      { q: "Pouvez-vous reprendre ma boutique actuelle ?", a: "Oui. Je regarde d'abord ce qui peut être conservé, puis je vous propose une refonte ou de simples corrections." },
    ],
    projects: ["Frenchie Compagny"],
    related: ["tunnel-de-vente-diagnostic", "configurateur-produit-3d", "creation-site-vitrine"],
    updated,
  }),
  page({
    slug: "developpement-application-mobile",
    label: "Développement d'application mobile",
    offer: "Application mobile",
    title: `Développement d'application mobile dès ${app}`,
    description: `Application iPhone et Android en React Native dès ${app} : 5 écrans, comptes utilisateurs, publication sur l'App Store et Google Play. Devis gratuit.`,
    h1: ["Développement d'application", `mobile, dès ${app}.`],
    intro:
      "Je développe votre application avec React Native : un seul code pour iPhone et Android, donc un budget et un entretien réduits. On commence par une première version utile, puis on la fait évoluer avec vos utilisateurs.",
    included: {
      title: "Ce que comprend la première version",
      items: [
        "5 écrans, sur iPhone et Android",
        "Des maquettes validées avec vous",
        "La création de compte et la connexion",
        "Une base de données pour vos contenus",
        "La publication sur l'App Store et Google Play",
      ],
    },
    sections: [
      {
        title: "Commencer petit, et bien",
        text: "Une application qui fait une chose utile vaut mieux qu'une application qui en fait dix à moitié. Nous choisissons ensemble l'action principale de vos utilisateurs, et les cinq premiers écrans servent uniquement à la réussir.",
      },
      {
        title: "Paiement et encaissement",
        text: "Je peux intégrer le paiement avec Stripe, et même l'encaissement sans contact directement sur iPhone, comme je l'ai fait pour NovaAsso. Ces fonctions sont chiffrées à part.",
      },
      {
        title: "Application ou site mobile ?",
        text: "Si vos clients viennent une fois par an, un bon site suffit. Une application se justifie quand ils reviennent souvent, ont besoin de notifications, ou utilisent l'appareil photo, la position ou le paiement sans contact.",
      },
    ],
    faq: [
      { q: "Quels frais demandent Apple et Google ?", a: "Un compte développeur Apple coûte 99 dollars par an, et un compte Google Play 25 dollars, une seule fois. Ils sont ouverts à votre nom." },
      { q: "Combien de temps dure la validation sur les stores ?", a: "Apple et Google examinent chaque application et peuvent demander des corrections. Le délai dépend d'eux, je prévois donc une marge dans le planning." },
      { q: "Et si j'ai besoin de plus de 5 écrans ?", a: "Le devis est adapté. Je vous propose souvent de garder les écrans secondaires pour une deuxième version." },
      { q: "Intervenez-vous sur une application existante ?", a: "Oui, si elle est en React Native ou Expo : correction de bug, nouvelle fonction ou mise à jour." },
    ],
    projects: ["NovaAsso"],
    related: ["creation-site-vitrine", "tunnel-de-vente-diagnostic"],
    updated,
  }),
  page({
    slug: "refonte-site-internet",
    label: "Refonte de site internet",
    offer: "Refonte de site",
    title: `Refonte de site internet dès ${refonte}`,
    description: `Votre site est lent, daté ou illisible sur mobile ? Refonte dès ${refonte}, en préservant vos contenus et votre référencement. Devis gratuit.`,
    h1: ["Refonte de site internet,", `dès ${refonte}.`],
    intro:
      "Un site daté fait douter avant même le premier contact. Je reprends le vôtre : je garde ce qui fonctionne, je corrige ce qui freine vos visiteurs, et je protège les positions déjà acquises sur Google.",
    included: {
      title: "Ce que comprend la refonte",
      items: [
        "Un point complet sur le site actuel",
        "Une nouvelle maquette, validée avec vous",
        "La reprise de vos textes et de vos images",
        "Les redirections de vos anciennes adresses",
        "Le contrôle du site après la mise en ligne",
      ],
    },
    sections: [
      {
        title: "Les signes qu'il est temps",
        text: "Le texte est trop petit sur téléphone, les pages mettent du temps à s'afficher, vous n'osez plus donner l'adresse à un client, ou plus personne ne sait comment modifier le site.",
      },
      {
        title: "Garder son référencement",
        text: "Changer les adresses des pages sans prévenir Google fait perdre des positions. Je relève donc les pages existantes et je redirige chaque ancienne adresse vers la nouvelle page correspondante.",
      },
      {
        title: "Refonte ou simple dépannage ?",
        text: "Tout ne demande pas une refonte. Si un bug ou une fonction manquante suffit à expliquer le problème, je vous le dis et je vous propose un dépannage.",
      },
    ],
    faq: [
      { q: "Mon site sera-t-il coupé pendant la refonte ?", a: "Non. Le nouveau site est préparé à part, sur une adresse de test. L'ancien reste en ligne jusqu'à votre accord." },
      { q: "Dois-je changer de nom de domaine ?", a: "Non, vous gardez votre nom de domaine et vos adresses e-mail." },
      { q: "Je n'ai plus les accès à mon site, est-ce grave ?", a: "Pas forcément. Le plus important est l'accès au nom de domaine. Nous faisons le point ensemble avant le devis." },
    ],
    projects: ["Au P'tit Gourmand"],
    related: ["creation-site-vitrine", "creation-boutique-en-ligne", "tunnel-de-vente-diagnostic"],
    updated,
  }),
  page({
    slug: "tunnel-de-vente-diagnostic",
    label: "Tunnel de vente et diagnostic",
    offer: "Tunnel de vente",
    title: `Tunnel de vente et diagnostic en ligne dès ${tunnel}`,
    description: `Un diagnostic guidé qui conseille vos visiteurs et les mène au bon produit. Création de tunnel de vente dès ${tunnel}, sur votre site actuel. Devis gratuit.`,
    h1: ["Tunnel de vente et diagnostic,", `dès ${tunnel}.`],
    intro:
      "Quand un visiteur hésite entre plusieurs produits, il repart. Un diagnostic lui pose quelques questions, comprend son besoin et lui recommande le bon choix, comme un vendeur le ferait en boutique.",
    included: {
      title: "Ce que comprend le parcours",
      items: [
        "La définition des questions avec vous",
        "Les règles qui relient les réponses à vos produits",
        "Une page de résultat claire, avec un bouton d'achat",
        "L'intégration à votre site, avec vos couleurs",
        "Un affichage soigné sur téléphone",
      ],
    },
    sections: [
      {
        title: "Pour quels produits ?",
        text: "Tous ceux que l'on choisit selon un profil : soins et cosmétiques, compléments, équipement, formations, prestations. Pour Frenchie Compagny, le parcours part d'un diagnostic capillaire et oriente vers les produits adaptés.",
      },
      {
        title: "Un bon diagnostic reste court",
        text: "Chaque question doit changer la recommandation, sinon elle est de trop. Nous partons de ce que vous demandez à vos clients en face à face, et nous gardons l'essentiel.",
      },
      {
        title: "Des options utiles",
        text: "L'envoi du résultat par e-mail ou le suivi des conversions peuvent compléter le parcours, à condition d'informer vos visiteurs et de recueillir leur accord quand il est nécessaire.",
      },
    ],
    faq: [
      { q: "Est-ce compatible avec mon site ?", a: "Oui dans la plupart des cas, notamment sur WordPress et Shopify. Je le vérifie avant le devis." },
      { q: "Pourrai-je changer les questions plus tard ?", a: "Oui. Dites-le au départ, et je prévois un moyen simple de les modifier." },
      { q: "Que deviennent les réponses des visiteurs ?", a: "Par défaut, elles servent uniquement à afficher le résultat. Si vous voulez les conserver, il faut l'indiquer clairement, surtout pour des informations sensibles comme la santé." },
    ],
    projects: ["Frenchie Compagny"],
    related: ["creation-boutique-en-ligne", "configurateur-produit-3d"],
    updated,
  }),
  page({
    slug: "configurateur-produit-3d",
    label: "Configurateur de produit 3D",
    offer: "Configurateur de produit",
    title: `Configurateur de produit 3D dès ${trois}`,
    description: `Vos clients choisissent couleurs et matières et voient le produit en 3D. Configurateur sur mesure dès ${trois}, intégré à votre site. Devis gratuit.`,
    h1: ["Configurateur de produit 3D,", `dès ${trois}.`],
    intro:
      "Vos clients choisissent une couleur, une matière ou une option, et voient le résultat en 3D avant d'acheter. Le configurateur s'intègre à votre site existant et fonctionne dans le navigateur, sans rien installer.",
    included: {
      title: "Ce que comprend le configurateur",
      items: [
        "Un produit, avec ses couleurs et ses matières",
        "Une vue 3D que l'on tourne et que l'on agrandit",
        "L'intégration à votre site existant",
        "Un affichage adapté au téléphone",
        "Des fichiers 3D allégés pour un chargement rapide",
      ],
    },
    sections: [
      {
        title: "Pour quels produits ?",
        text: "Le mobilier, la bijouterie, la chaussure, la pâtisserie sur commande : partout où le client hésite parce qu'il n'arrive pas à imaginer le résultat.",
      },
      {
        title: "Avec ou sans modèle 3D",
        text: "Si votre fabricant dispose déjà de fichiers 3D, je les adapte au web. Sinon, la modélisation peut être ajoutée au devis à partir de photos et de dimensions.",
      },
      {
        title: "La technologie",
        text: "Je travaille avec Three.js et React Three Fiber, qui affichent la 3D directement dans la page. Vous n'êtes donc pas lié à l'abonnement d'une plateforme de configuration.",
      },
    ],
    faq: [
      { q: "Le configurateur peut-il ajouter le produit au panier ?", a: "Oui, en option : la configuration choisie est transmise à votre boutique avec la commande." },
      { q: "La 3D ralentit-elle le site ?", a: "Elle demande plus de données qu'une photo. J'allège les modèles et je ne charge la 3D que lorsqu'elle est utile." },
      { q: "Peut-on ajouter d'autres produits ensuite ?", a: "Oui. Le premier produit pose la base, les suivants sont chiffrés séparément." },
    ],
    projects: [],
    related: ["creation-boutique-en-ligne", "tunnel-de-vente-diagnostic"],
    updated,
  }),
  page({
    slug: "developpeur-web-rosny-sous-bois",
    label: "Développeur web à Rosny-sous-Bois",
    offer: "Site vitrine",
    title: "Développeur web à Rosny-sous-Bois (93)",
    description: `Développeur web freelance à Rosny-sous-Bois, en Seine-Saint-Denis. Site vitrine dès ${vitrine}, boutique en ligne dès ${boutique}, application mobile. Devis gratuit.`,
    h1: ["Développeur web", "à Rosny-sous-Bois."],
    intro:
      "Je suis Brice Vignal, développeur web et mobile installé à Rosny-sous-Bois, en Seine-Saint-Denis. Je crée des sites, des boutiques en ligne et des applications pour les commerces, les indépendants et les associations.",
    included: {
      title: "Ce que je peux faire pour vous",
      items: [
        `Un site vitrine, dès ${vitrine}`,
        `Une boutique Shopify ou WordPress, dès ${boutique}`,
        `La refonte de votre site actuel, dès ${refonte}`,
        `Une application iPhone et Android, dès ${app}`,
        "Un dépannage ou une maintenance mensuelle",
      ],
    },
    sections: [
      {
        title: "Un interlocuteur du département",
        text: "Vous échangez directement avec la personne qui développe votre site, sans intermédiaire. Tout peut se faire à distance, par téléphone ou en visio, que vous soyez à Rosny-sous-Bois, ailleurs en Seine-Saint-Denis ou à Paris.",
      },
      {
        title: "Être trouvé près de chez vous",
        text: "Pour un commerce local, le site ne fait pas tout. Une fiche d'établissement Google à jour, avec les bons horaires, des photos et des avis, compte autant. Je relie les deux et je vérifie que vos coordonnées sont identiques partout.",
      },
      {
        title: "Un parcours technique solide",
        text: "Je suis titulaire d'un master 2 d'expert en informatique, spécialité architecte web et big data. Je travaille avec React, Next.js, React Native et Three.js, et avec Shopify ou WordPress quand c'est plus adapté.",
      },
    ],
    faq: [
      { q: "Travaillez-vous uniquement en Seine-Saint-Denis ?", a: "Non. Je travaille à distance partout en France, y compris en outre-mer : l'un de mes projets est le site d'un restaurant en Guadeloupe." },
      { q: "Comment se passe le premier échange ?", a: "Vous décrivez votre projet dans le formulaire. Je vous pose quelques questions, puis je vous envoie un devis gratuit à prix fixe." },
      { q: "Facturez-vous la TVA ?", a: "Non, la TVA n'est pas applicable (article 293 B du CGI). Le prix du devis est donc le prix que vous payez." },
    ],
    projects: ["Au P'tit Gourmand", "Frenchie Compagny"],
    related: ["creation-site-vitrine", "creation-boutique-en-ligne", "developpement-application-mobile", "refonte-site-internet"],
    updated,
  }),
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
