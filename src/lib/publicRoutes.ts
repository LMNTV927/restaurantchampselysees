export const MAX_PRERENDER_PAGES = 100;

export interface PublicPageRoute {
  path: string;
  source: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
}

export const PUBLIC_PAGES: PublicPageRoute[] = [
  { path: "/", source: "src/pages/site/Home.tsx", changefreq: "weekly", priority: "1.0" },
  { path: "/evenementiel", source: "src/pages/site/Evenementiel.tsx", changefreq: "weekly", priority: "0.9" },
  { path: "/anniversaire-restaurant-paris", source: "src/pages/site/Anniversaire.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/afterwork-paris-champs-elysees", source: "src/pages/site/Afterwork.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/privatisation-restaurant-paris", source: "src/pages/site/Privatisation.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/evjf-paris-champs-elysees", source: "src/pages/site/Evjf.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-entreprise-paris", source: "src/pages/site/SoireeEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/seminaire-entreprise-restaurant-paris", source: "src/pages/site/SeminaireEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/repas-affaires-restaurant-paris", source: "src/pages/site/RepasAffaires.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/cocktail-dinatoire-paris", source: "src/pages/site/CocktailDinatoire.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/diner-groupe-restaurant-paris", source: "src/pages/site/DinerGroupe.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/lancement-produit-restaurant-paris", source: "src/pages/site/LancementProduit.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/team-building-restaurant-paris", source: "src/pages/site/TeamBuilding.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-dansante-paris", source: "src/pages/site/SoireeDansante.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/reveillon-entreprise-paris", source: "src/pages/site/ReveillonEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/restaurant-ouvert-tard-paris", source: "src/pages/site/RestaurantOuvertTard.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/mariage-petit-comite-paris", source: "src/pages/site/MariagePetitComite.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/bapteme-restaurant-paris", source: "src/pages/site/Bapteme.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/evg-restaurant-paris", source: "src/pages/site/Evg.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/location-salle-seminaire-paris", source: "src/pages/site/LocationSalleSeminaire.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/diner-fin-annee-entreprise-paris", source: "src/pages/site/DinerFinAnneeEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/arbre-de-noel-entreprise-paris", source: "src/pages/site/ArbreDeNoelEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/pot-de-depart-entreprise-paris", source: "src/pages/site/PotDeDepartEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/gala-caritatif-entreprise-paris", source: "src/pages/site/GalaCaritatifEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-lancement-association-paris", source: "src/pages/site/SoireeLancementAssociation.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/diner-cohesion-multi-sites-paris", source: "src/pages/site/DinerCohesionMultiSites.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-remise-de-prix-entreprise-paris", source: "src/pages/site/SoireeRemiseDePrix.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-remerciement-clients-paris", source: "src/pages/site/SoireeRemerciementClients.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/garden-party-entreprise-paris", source: "src/pages/site/GardenPartyEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/fiancailles-restaurant-paris", source: "src/pages/site/FiancaillesRestaurant.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/anniversaire-entreprise-restaurant-paris", source: "src/pages/site/AnniversaireEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-cse-restaurant-paris", source: "src/pages/site/SoireeCse.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-club-sportif-paris", source: "src/pages/site/SoireeClubSportif.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/inauguration-locaux-entreprise-paris", source: "src/pages/site/InaugurationLocaux.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/soiree-alumni-anciens-eleves-paris", source: "src/pages/site/SoireeAlumni.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/diner-association-professionnelle-paris", source: "src/pages/site/DinerAssociationProfessionnelle.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/ceremonie-parrainage-ecole-paris", source: "src/pages/site/CeremonieParrainageEcole.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/diner-voeux-entreprise-paris", source: "src/pages/site/DinerVoeuxEntreprise.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/restaurant", source: "src/pages/site/Restaurant.tsx", changefreq: "monthly", priority: "0.8" },
  { path: "/galerie", source: "src/pages/site/Galerie.tsx", changefreq: "monthly", priority: "0.6" },
  { path: "/avis", source: "src/pages/site/Avis.tsx", changefreq: "monthly", priority: "0.6" },
  { path: "/faq", source: "src/pages/site/Faq.tsx", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", source: "src/pages/site/Contact.tsx", changefreq: "monthly", priority: "0.7" },
  { path: "/politique-de-confidentialite", source: "src/pages/site/PolitiqueConfidentialite.tsx", changefreq: "yearly", priority: "0.2" },
  { path: "/politique-de-cookies", source: "src/pages/site/PolitiqueCookies.tsx", changefreq: "yearly", priority: "0.2" },
  { path: "/mentions-legales", source: "src/pages/site/MentionsLegales.tsx", changefreq: "yearly", priority: "0.2" },
];

export const PUBLIC_PAGE_PATHS = PUBLIC_PAGES.map((page) => page.path);

export function isPublicPagePath(pathname: string): boolean {
  const normalized = pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  return PUBLIC_PAGE_PATHS.includes(normalized);
}
