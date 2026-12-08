// Configuration centralisée du site - Source unique de vérité
// Toutes les valeurs viennent des variables d'environnement (PUBLIC_*)

export const siteConfig = {
  // Identité
  name: "Le Grand Livre de Noël",
  subtitle: "Cahier de missions, Noël 2026 et Nouvel An 2027",
  description: "Le livre d'activités de Noël ultime pour occuper vos enfants (4-8 ans) pendant les fêtes : écriture, dessin, logique, coloriage. PDF à imprimer chez vous, réimprimable à volonté. Téléchargement immédiat.",

  // URLs critiques
  chariowUrl: import.meta.env.PUBLIC_CHARIOW_URL || "https://vvdwdhnv.mychariow.shop/prd_svk1ql7i/checkout",
  whatsappUrl: import.meta.env.PUBLIC_WHATSAPP_URL || "https://wa.me/2290141506557?text=Bonjour%2C%20je%20souhaite%20des%20infos%20sur%20Le%20Grand%20Livre%20de%20No%C3%ABl",
  whatsappNumber: "2290141506557",

  // Prix
  pricePromo: Number(import.meta.env.PUBLIC_PRICE_PROMO) || 2000,
  priceNormal: Number(import.meta.env.PUBLIC_PRICE_NORMAL) || 8000,
  currency: "FCFA",
  currencyCode: "XOF",

  // Dates
  christmasDate: import.meta.env.PUBLIC_CHRISTMAS_DATE || "2026-12-25T00:00:00",
  promoEndDate: "2026-12-31T23:59:59",

  // Vidéos (YouTube IDs - à remplacer par les vrais)
  videoIds: {
    presentation: import.meta.env.PUBLIC_VIDEO_ID_1 || "VIDEO_ID_1",
    apercu: import.meta.env.PUBLIC_VIDEO_ID_2 || "VIDEO_ID_2",
    paiement: import.meta.env.PUBLIC_VIDEO_ID_3 || "VIDEO_ID_3",
  },

  // Thumbnails vidéos
  videoThumbnails: {
    presentation: "/assets/video-thumbnails/video1.svg",
    apercu: "/assets/video-thumbnails/video2.svg",
    paiement: "/assets/video-thumbnails/video3.svg",
  },

  // SEO / Open Graph
  ogImage: "/assets/backgrounds/6ac1a54b-f346-4205-9d5b-d37a97dbca3e.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterHandle: "@legrandlvredenoel",

  // Contact
  email: "contact@legrandlvredenoel.com",

  // Modules (conforme au brief)
  modules: [
    {
      id: 1,
      name: "Atelier d'écriture",
      subtitle: "Le Carnet de Mission",
      pages: "3–17",
      pageCount: 15,
      description: "Carte des lettres, tracé des majuscules et minuscules A à Z avec flèches de sens et mots illustrés, syllabes secrètes, mots du village, lettre au Père Noël, premier vœu 2027",
      icon: "pen-tool",
      color: "rouge-baie",
      benefits: ["Écriture progressive", "Lecture syllabique", "Expression écrite"],
    },
    {
      id: 2,
      name: "Dessin et coloriage",
      subtitle: "Les Héros en Action",
      pages: "18–42",
      pageCount: 25,
      description: "8 sujets en double page (modèle couleur et version à colorier), 4 dessins pas à pas, 2 coloriages codés par numéros, village à colorier, création d'un masque/accessoire à découper",
      icon: "palette",
      color: "vert-sapin",
      benefits: ["Dessin guidé", "Coloriage créatif", "Motricité fine"],
    },
    {
      id: 3,
      name: "Le défi des petits génies",
      subtitle: "Mission Logique",
      pages: "43–49",
      pageCount: 7,
      description: "Objets cachés, labyrinthe du traîneau, 7 différences, sudoku de cadeaux, points à relier, défi final (observation, comptage, logique)",
      icon: "brain",
      color: "or",
      benefits: ["Logique", "Observation", "Résolution de problèmes"],
    },
    {
      id: 4,
      name: "Coin récompense",
      subtitle: "Mission Finale",
      pages: "50–55",
      pageCount: 6,
      description: "Diplôme de super-héros de Noël, étiquettes de cadeaux à colorier et découper, carte de vœux 2027, page bilan, remerciements",
      icon: "award",
      color: "bleu-nuit",
      benefits: ["Fierté", "Personnalisation", "Souvenir durable"],
    },
  ],

  // Total pages
  totalPages: 55,

  // Arguments de vente (ordre d'importance)
  sellingPoints: [
    "Réimpression illimitée (usage familial)",
    "Occuper les enfants sans écran, utile",
    "Ambiance Noël complète (étoile, diplôme, carte vœux)",
    "Achat et réception immédiats",
    "Plusieurs enfants = un seul achat",
    "Urgence réelle : Noël approche",
  ],

  // Objections traitées
  objections: [
    "Pas d'imprimante → cybercafé/reprographie, impression sélective",
    "Coût encre → imprimer seulement certaines pages, version N&B possible",
    "Livre papier ? → Non, PDF numérique à imprimer (clair dès le hero)",
    "Paiement → vidéo 3 + section dédiée",
    "Âge/format/contenu → FAQ + sections détaillées",
  ],

  // Preuve sociale : masquée par défaut
  showSocialProof: false,

  // Garantie (à confirmer selon Chariow)
  guarantee: {
    enabled: false,
    text: "Garantie satisfait ou remboursé selon conditions Chariow",
  },

  // Moyens de paiement (à confirmer pour vidéo 3 et FAQ)
  paymentMethods: ["Mobile Money", "Carte bancaire", "Virement"],

  // Analytics events
  analytics: {
    metaPixelId: import.meta.env.PUBLIC_META_PIXEL_ID || "1659255738975721",
    ctaClick: "cta_click",
    videoPlay: "video_play",
    flipbookOpen: "flipbook_open",
    faqOpen: "faq_open",
  },
};

// Helpers pour formater
export function formatPrice(amount: number, currency = "FCFA"): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " " + currency;
}

export function getChariowUrl(ctaPosition?: string): string {
  const base = siteConfig.chariowUrl;
  if (ctaPosition) {
    const separator = base.includes("?") ? "&" : "?";
    return `${base}${separator}utm_source=landing&utm_medium=button&utm_campaign=noel2026&utm_content=${ctaPosition}`;
  }
  return base;
}

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (message) {
    return `${base}?text=${encodeURIComponent(message)}`;
  }
  return base;
}

// Configuration pour le build statique (valeurs par défaut si pas d'env)
export const staticDefaults = {
  chariowUrl: "https://vvdwdhnv.mychariow.shop/prd_svk1ql7i/checkout",
  whatsappUrl: "https://wa.me/2290141506557?text=Bonjour%2C%20je%20souhaite%20des%20infos%20sur%20Le%20Grand%20Livre%20de%20No%C3%ABl",
  pricePromo: 2000,
  priceNormal: 8000,
  christmasDate: "2026-12-25T00:00:00",
};