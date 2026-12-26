export interface PageMetadata {
  title: string;
  description: string;
}

export const PAGE_METADATA: Record<string, PageMetadata> = {
  "/": {
    title: "Prince Palace | Restaurant lounge Champs-Élysées",
    description: "Soirées privées, anniversaires, EVJF, cocktails et privatisation aux Champs-Élysées. Restaurant lounge haut de gamme à Paris 8. Réservation en ligne.",
  },
  "/evenementiel": {
    title: "Privatisation restaurant Paris | Champs-Élysées",
    description: "Privatisation de restaurant à Paris 8 : anniversaire, EVJF ou dîner d'entreprise aux Champs-Élysées, de 10 à 500 personnes. Devis gratuit et sur mesure.",
  },
  "/anniversaire-restaurant-paris": {
    title: "Anniversaire restaurant Paris | Champs-Élysées",
    description: "Anniversaire au restaurant à Paris : table décorée, gâteau, espace privatisé, puis ambiance club jusqu'à 5h. Guide pratique et réservation en ligne.",
  },
  "/afterwork-paris-champs-elysees": {
    title: "Afterwork Paris : DJ et dîner aux Champs-Élysées",
    description: "Afterwork à Paris au Prince Palace : service dès 17h, espaces privatifs, DJ et ambiance club jusqu'à 5h aux Champs-Élysées. Réservez votre soirée.",
  },
  "/privatisation-restaurant-paris": {
    title: "Privatisation restaurant Paris | 500 places Paris 8",
    description: "Privatisez un restaurant à Paris : espace dès 10 personnes, privatisation jusqu'à 500 invités, dîner ou soirée avec DJ aux Champs-Élysées. Devis groupe.",
  },
  "/evjf-paris-champs-elysees": {
    title: "EVJF à Paris : dîner, DJ et soirée club aux Champs-Élysées",
    description: "Enterrement de vie de jeune fille à Paris : dîner dès 17h, espace dédié dès 10 personnes, DJ et ambiance club jusqu'à 5h au Prince Palace, Champs-Élysées.",
  },
  "/soiree-entreprise-paris": {
    title: "Soirée d'entreprise à Paris : 500 places Champs-Élysées",
    description: "Soirée d'entreprise à Paris : afterwork, cocktail, dîner assis ou soirée de fin d'année avec DJ, de 10 à 500 invités aux Champs-Élysées. Devis sur mesure.",
  },
  "/seminaire-entreprise-restaurant-paris": {
    title: "Séminaire d'entreprise à Paris : restaurant Champs-Élysées",
    description: "Séminaire d'entreprise à Paris 8e : espace privatisable aux Champs-Élysées, réunion puis dîner et club jusqu'à 5h. Jusqu'à 500 personnes. Devis sur mesure.",
  },
  "/repas-affaires-restaurant-paris": {
    title: "Dîner d'affaires à Paris 8e : restaurant Champs-Élysées",
    description: "Repas d'affaires à Paris 8e : table aux Champs-Élysées dès 17h, de 2 à 500 convives, jusqu'à 5h du jeudi au dimanche. Devis sur mesure pour les groupes.",
  },
  "/cocktail-dinatoire-paris": {
    title: "Cocktail dînatoire Paris 8e : réception Champs-Élysées",
    description: "Cocktail dînatoire à Paris 8e : réception debout aux Champs-Élysées jusqu'à 500 invités dès 17h, pièces à passer et stations. Devis pour votre groupe.",
  },
  "/diner-groupe-restaurant-paris": {
    title: "Dîner de groupe à Paris 8e : grande table Champs-Élysées",
    description: "Dîner de groupe à Paris 8e : tables réunies de 10 à 250 convives aux Champs-Élysées, dès 17h et jusqu'à 5h. Menu de groupe et devis sur mesure.",
  },
  "/lancement-produit-restaurant-paris": {
    title: "Lancement de produit à Paris 8e : soirée de révélation",
    description: "Organisez un lancement de produit à Paris 8e : jusqu'à 500 invités debout aux Champs-Élysées, dès 17h, cocktail et DJ jusqu'à 5h. Devis sur mesure.",
  },
  "/team-building-restaurant-paris": {
    title: "Team building restaurant Paris 8e : mélanger les équipes",
    description: "Team building aux Champs-Élysées : tables composées, dîner assis ou cocktail, de 10 à 250 collègues, dès 17h et jusqu'à 5h. Devis rapide pour votre équipe.",
  },
  "/soiree-dansante-paris": {
    title: "Soirée dansante à Paris 8e : dîner puis piste jusqu'à 5h",
    description: "Soirée dansante aux Champs-Élysées : dîner, bascule vers la piste, DJ dès minuit et horaires réels. Groupes dès 10 personnes, devis rapide et sur mesure.",
  },
  "/reveillon-entreprise-paris": {
    title: "Réveillon d'entreprise à Paris | Prince Palace",
    description: "Réveillon d'entreprise à Paris : dîner, privatisation et soirée dansante, jusqu'à 500 invités aux Champs-Élysées. Devis sur mesure pour votre réveillon.",
  },
  "/restaurant-ouvert-tard-paris": {
    title: "Restaurant ouvert tard à Paris : dîner jusqu'à 5h",
    description: "Restaurant ouvert tard à Paris, jusqu'à 5h du jeudi au dimanche : accès après 22h et réservation par créneaux aux Champs-Élysées. Réservez en ligne.",
  },
  "/mariage-petit-comite-paris": {
    title: "Mariage en petit comité à Paris : dîner au restaurant",
    description: "Mariage en petit comité à Paris : dîner intime, table dressée, option privatisation et soirée club aux Champs-Élysées. Devis sur mesure pour votre mariage.",
  },
  "/bapteme-restaurant-paris": {
    title: "Dîner de baptême à Paris : fêter en famille au restaurant",
    description: "Dîner de baptême à Paris en famille : formats selon le nombre d'invités, horaires du soir et option privatisation aux Champs-Élysées. Devis sur mesure.",
  },
  "/evg-restaurant-paris": {
    title: "EVG à Paris : dîner et soirée club aux Champs-Élysées",
    description: "Organisez un EVG à Paris : dîner dès 17h, espace dédié dès 10 personnes, DJ et club jusqu'à 5h au Prince Palace, Champs-Élysées. Devis pour votre groupe.",
  },
  "/location-salle-seminaire-paris": {
    title: "Location de salle de séminaire aux Champs-Élysées",
    description: "Location de salle de séminaire à Paris 8e : espace de 10 à 500 personnes, restauration sur place, créneaux dès 17h et soirée jusqu'à 5h. Devis sur mesure.",
  },
  "/diner-fin-annee-entreprise-paris": {
    title: "Dîner de fin d'année d'entreprise à Paris",
    description: "Dîner de fin d'année d'entreprise à Paris 8e : groupe dès 10 personnes, menu de fête, discours et soirée jusqu'à 5h aux Champs-Élysées. Devis sur mesure.",
  },
  "/arbre-de-noel-entreprise-paris": {
    title: "Arbre de Noël d'entreprise à Paris 8e | Prince Palace",
    description: "Arbre de Noël d'entreprise aux Champs-Élysées : enfants et parents réunis dès 17h, distribution des cadeaux et dîner de fête. Devis sur mesure.",
  },
  "/pot-de-depart-entreprise-paris": {
    title: "Pot de départ d'entreprise à Paris 8e | Prince Palace",
    description: "Pot de départ, retraite ou fin de mission : le format entre le pot improvisé et le dîner assis, dès 17h aux Champs-Élysées. Devis sur mesure pour groupes.",
  },
  "/gala-caritatif-entreprise-paris": {
    title: "Gala caritatif d'entreprise à Paris 8e | Prince Palace",
    description: "Gala de charité aux Champs-Élysées : temps de collecte, plan de salle et programme maîtrisé. Dîner assis ou cocktail dès 17h. Devis sur mesure.",
  },
  "/soiree-lancement-association-paris": {
    title: "Soirée de lancement d'association à Paris 8e | Prince Palace",
    description: "Lancer une association : stand d'adhésion, ordre des prises de parole, format selon le budget. Cocktail debout ou dîner assis, dès 17h aux Champs-Élysées.",
  },
  "/diner-cohesion-multi-sites-paris": {
    title: "Dîner de cohésion multi-sites à Paris 8e | Prince Palace",
    description: "Réunissez les équipes de vos sites autour d'un dîner : plan de table, retours adaptés aux trains, formats de 30 à 250 convives, dès 17h aux Champs-Élysées.",
  },
  "/soiree-remise-de-prix-entreprise-paris": {
    title: "Remise de prix en entreprise à Paris 8e | Prince Palace",
    description: "Réussissez une remise de prix interne : catégories, scène, moment de la remise dans le repas, formats de 60 à 500 convives. Restaurant dès 17h à Paris 8e.",
  },
  "/soiree-remerciement-clients-paris": {
    title: "Soirée de remerciement clients à Paris 8e | Prince Palace",
    description: "Réussir une soirée de remerciement clients : plan de table, mot du dirigeant, conjoints, 30 à 500 invités. Restaurant événementiel Paris 8e.",
  },
  "/garden-party-entreprise-paris": {
    title: "Garden-party d'entreprise à Paris 8e | Prince Palace",
    description: "Garden-party d'entreprise en soirée à Paris 8 : les codes de l'été sans pelouse, le calendrier de réservation et les formats de 10 à 500 invités.",
  },
  "/fiancailles-restaurant-paris": {
    title: "Fiançailles au restaurant à Paris 8e | Prince Palace",
    description: "Dîner de fiançailles à Paris 8 : plan de table entre deux familles, moment des discours, déroulé de 19h à minuit et formats de 6 à 150 invités.",
  },
  "/anniversaire-entreprise-restaurant-paris": {
    title: "Anniversaire d'entreprise à Paris 8 | Prince Palace",
    description: "Fêter les 5, 10 ou 20 ans de votre société à Paris 8 : frise chronologique, anciens salariés, photo par promotion et déroulé de 18h30 à minuit.",
  },
  "/soiree-cse-restaurant-paris": {
    title: "Soirée CSE restaurant Paris 8 | Prince Palace",
    description: "Soirée du comité social et économique à Paris 8 : budget ASC, devis établi au nom du CSE, inscriptions des salariés et formats de 20 à 500 personnes.",
  },
  "/soiree-club-sportif-paris": {
    title: "Soirée fin de saison club sportif Paris 8 | Prince Palace",
    description: "Soirée de fin de saison d'un club sportif à Paris 8 : tarif licenciés et familles, remise des récompenses, bénévoles et formats de 20 à 500 personnes.",
  },
  "/inauguration-locaux-entreprise-paris": {
    title: "Inauguration de locaux à Paris 8e | Prince Palace",
    description: "Inauguration de nouveaux locaux puis dîner au restaurant à Paris 8 : visite sur place, bascule vers les Champs-Élysées, discours et formats de 10 à 500.",
  },
  "/soiree-alumni-anciens-eleves-paris": {
    title: "Soirée alumni à Paris 8e | Retrouvailles anciens élèves",
    description: "Soirée alumni à Paris 8 : cartons par année de promo, plan de table, no-show des inscriptions, déroulé de 19h à minuit et formats de 10 à 500 convives.",
  },
  "/diner-association-professionnelle-paris": {
    title: "Dîner association professionnelle Paris 8e | Prince Palace",
    description: "Dîner annuel d'une association professionnelle à Paris 8 : assemblée générale avant le repas, tables brassées, cartons neutres et devis détaillé.",
  },
  "/ceremonie-parrainage-ecole-paris": {
    title: "Cérémonie de parrainage d'école à Paris 8 | Prince Palace",
    description: "Cérémonie de parrainage d'une promotion à Paris 8 : binômes parrain-filleul, tables brassées, horaires calés sur les cours et devis détaillé pour l'école.",
  },
  "/diner-voeux-entreprise-paris": {
    title: "Dîner des vœux d'entreprise à Paris 8 | Prince Palace",
    description: "Dîner des vœux d'entreprise en janvier à Paris 8 : chiffres de l'année clos, format de parole, déroulé de 18h30 à minuit et devis société ou CSE.",
  },
  "/restaurant": {
    title: "Restaurant lounge Champs-Élysées | Prince Palace Paris 8",
    description: "Dînez tard dans un restaurant lounge des Champs-Élysées : cuisine généreuse, ambiance feutrée et service soigné. Réservez votre table à Paris 8 en ligne.",
  },
  "/galerie": {
    title: "Galerie photos | Prince Palace, lounge événementiel Paris 8",
    description: "Découvrez la salle, les soirées privées et la table du Prince Palace, restaurant lounge événementiel des Champs-Élysées. Réservez votre soirée à Paris.",
  },
  "/avis": {
    title: "Avis clients | Prince Palace, événementiel Champs-Élysées",
    description: "Avis sur le Prince Palace : soirées privées, anniversaires, cocktails d'entreprise et dîners aux Champs-Élysées, Paris 8. Réservation en ligne.",
  },
  "/faq": {
    title: "FAQ | Prince Palace, restaurant événementiel Champs-Élysées",
    description: "Capacité, horaires, privatisation, dress code, accès PMR et réservation : toutes les réponses sur le Prince Palace, Paris 8. Préparez votre visite.",
  },
  "/contact": {
    title: "Contact & devis événementiel | Prince Palace Paris 8",
    description: "Contactez le Prince Palace, 76 Avenue des Champs-Élysées, Paris 8 : téléphone, e-mail et demande de devis événementiel par WhatsApp. Devis sur mesure.",
  },
  "/politique-de-confidentialite": {
    title: "Politique de confidentialité | Prince Palace Paris",
    description: "Données de réservation, allergies, destinataires, conservation et droits des clients : consultez la politique de confidentialité du Prince Palace à Paris.",
  },
  "/politique-de-cookies": {
    title: "Politique de cookies | Prince Palace Paris",
    description: "Cookies nécessaires, CookieYes, Google Ads et statistiques de visites : découvrez leur fonctionnement et la gestion de vos choix au Prince Palace à Paris.",
  },
  "/mentions-legales": {
    title: "Mentions légales | Prince Palace Paris",
    description: "Mentions légales du Prince Palace à Paris : éditeur, hébergeur, réservations et données personnelles. Voir les politiques de confidentialité et cookies.",
  },
};
