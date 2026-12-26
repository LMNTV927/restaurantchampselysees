import { Suspense, lazy } from "react";
import { Navigate, Outlet } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BookingPage } from "./pages/BookingPage";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { RouteRobots } from "./components/Site/RouteRobots";
import { SiteLayout } from "./components/Site/SiteLayout";
import Home from "./pages/site/Home";
import Evenementiel from "./pages/site/Evenementiel";
import Anniversaire from "./pages/site/Anniversaire";
import Afterwork from "./pages/site/Afterwork";
import Privatisation from "./pages/site/Privatisation";
import Evjf from "./pages/site/Evjf";
import SoireeEntreprise from "./pages/site/SoireeEntreprise";
import SeminaireEntreprise from "./pages/site/SeminaireEntreprise";
import RepasAffaires from "./pages/site/RepasAffaires";
import CocktailDinatoire from "./pages/site/CocktailDinatoire";
import DinerGroupe from "./pages/site/DinerGroupe";
import LancementProduit from "./pages/site/LancementProduit";
import TeamBuilding from "./pages/site/TeamBuilding";
import SoireeDansante from "./pages/site/SoireeDansante";
import ReveillonEntreprise from "./pages/site/ReveillonEntreprise";
import RestaurantOuvertTard from "./pages/site/RestaurantOuvertTard";
import MariagePetitComite from "./pages/site/MariagePetitComite";
import Bapteme from "./pages/site/Bapteme";
import Evg from "./pages/site/Evg";
import LocationSalleSeminaire from "./pages/site/LocationSalleSeminaire";
import DinerFinAnneeEntreprise from "./pages/site/DinerFinAnneeEntreprise";
import ArbreDeNoelEntreprise from "./pages/site/ArbreDeNoelEntreprise";
import PotDeDepartEntreprise from "./pages/site/PotDeDepartEntreprise";
import GalaCaritatifEntreprise from "./pages/site/GalaCaritatifEntreprise";
import SoireeLancementAssociation from "./pages/site/SoireeLancementAssociation";
import DinerCohesionMultiSites from "./pages/site/DinerCohesionMultiSites";
import SoireeRemiseDePrix from "./pages/site/SoireeRemiseDePrix";
import SoireeRemerciementClients from "./pages/site/SoireeRemerciementClients";
import GardenPartyEntreprise from "./pages/site/GardenPartyEntreprise";
import FiancaillesRestaurant from "./pages/site/FiancaillesRestaurant";
import AnniversaireEntreprise from "./pages/site/AnniversaireEntreprise";
import SoireeCse from "./pages/site/SoireeCse";
import SoireeClubSportif from "./pages/site/SoireeClubSportif";
import InaugurationLocaux from "./pages/site/InaugurationLocaux";
import SoireeAlumni from "./pages/site/SoireeAlumni";
import DinerAssociationProfessionnelle from "./pages/site/DinerAssociationProfessionnelle";
import CeremonieParrainageEcole from "./pages/site/CeremonieParrainageEcole";
import DinerVoeuxEntreprise from "./pages/site/DinerVoeuxEntreprise";
import Restaurant from "./pages/site/Restaurant";
import Galerie from "./pages/site/Galerie";
import Avis from "./pages/site/Avis";
import Faq from "./pages/site/Faq";
import Contact from "./pages/site/Contact";
import PolitiqueConfidentialite from "./pages/site/PolitiqueConfidentialite";
import PolitiqueCookies from "./pages/site/PolitiqueCookies";
import MentionsLegales from "./pages/site/MentionsLegales";
import NotFound from "./pages/NotFound";

// Les pages privées restent chargées à la demande ; le tunnel de réservation est inchangé.
const Index = lazy(() => import("./pages/Index"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const EmailPreviewPage = lazy(() => import("./pages/EmailPreviewPage"));
const ThankYouEmailPreviewPage = lazy(() => import("./pages/ThankYouEmailPreviewPage"));
const ModifyReservationPage = lazy(() => import("./pages/ModifyReservationPage"));
const CancelReservationPage = lazy(() => import("./pages/CancelReservationPage"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center text-muted-foreground">
    Chargement...
  </div>
);

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <RouteFallback />;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function LoginRoute() {
  const { user, loading } = useAuth();
  if (loading) return <RouteFallback />;
  if (user) return <Navigate to="/dashboard" replace />;
  return <LoginPage />;
}

function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouteRobots />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

const withSuspense = (children: React.ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{children}</Suspense>
);

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/login", element: withSuspense(<LoginRoute />) },
      {
        element: <SiteLayout />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/evenementiel", element: <Evenementiel /> },
          { path: "/anniversaire-restaurant-paris", element: <Anniversaire /> },
          { path: "/afterwork-paris-champs-elysees", element: <Afterwork /> },
          { path: "/privatisation-restaurant-paris", element: <Privatisation /> },
          { path: "/evjf-paris-champs-elysees", element: <Evjf /> },
          { path: "/soiree-entreprise-paris", element: <SoireeEntreprise /> },
          { path: "/seminaire-entreprise-restaurant-paris", element: <SeminaireEntreprise /> },
          { path: "/repas-affaires-restaurant-paris", element: <RepasAffaires /> },
          { path: "/cocktail-dinatoire-paris", element: <CocktailDinatoire /> },
          { path: "/diner-groupe-restaurant-paris", element: <DinerGroupe /> },
          { path: "/lancement-produit-restaurant-paris", element: <LancementProduit /> },
          { path: "/team-building-restaurant-paris", element: <TeamBuilding /> },
          { path: "/soiree-dansante-paris", element: <SoireeDansante /> },
          { path: "/reveillon-entreprise-paris", element: <ReveillonEntreprise /> },
          { path: "/restaurant-ouvert-tard-paris", element: <RestaurantOuvertTard /> },
          { path: "/mariage-petit-comite-paris", element: <MariagePetitComite /> },
          { path: "/bapteme-restaurant-paris", element: <Bapteme /> },
          { path: "/evg-restaurant-paris", element: <Evg /> },
          { path: "/location-salle-seminaire-paris", element: <LocationSalleSeminaire /> },
          { path: "/diner-fin-annee-entreprise-paris", element: <DinerFinAnneeEntreprise /> },
          { path: "/arbre-de-noel-entreprise-paris", element: <ArbreDeNoelEntreprise /> },
          { path: "/pot-de-depart-entreprise-paris", element: <PotDeDepartEntreprise /> },
          { path: "/gala-caritatif-entreprise-paris", element: <GalaCaritatifEntreprise /> },
          { path: "/soiree-lancement-association-paris", element: <SoireeLancementAssociation /> },
          { path: "/diner-cohesion-multi-sites-paris", element: <DinerCohesionMultiSites /> },
          { path: "/soiree-remise-de-prix-entreprise-paris", element: <SoireeRemiseDePrix /> },
          { path: "/soiree-remerciement-clients-paris", element: <SoireeRemerciementClients /> },
          { path: "/garden-party-entreprise-paris", element: <GardenPartyEntreprise /> },
          { path: "/fiancailles-restaurant-paris", element: <FiancaillesRestaurant /> },
          { path: "/anniversaire-entreprise-restaurant-paris", element: <AnniversaireEntreprise /> },
          { path: "/soiree-cse-restaurant-paris", element: <SoireeCse /> },
          { path: "/soiree-club-sportif-paris", element: <SoireeClubSportif /> },
          { path: "/inauguration-locaux-entreprise-paris", element: <InaugurationLocaux /> },
          { path: "/soiree-alumni-anciens-eleves-paris", element: <SoireeAlumni /> },
          { path: "/diner-association-professionnelle-paris", element: <DinerAssociationProfessionnelle /> },
          { path: "/ceremonie-parrainage-ecole-paris", element: <CeremonieParrainageEcole /> },
          { path: "/diner-voeux-entreprise-paris", element: <DinerVoeuxEntreprise /> },
          { path: "/restaurant", element: <Restaurant /> },
          { path: "/galerie", element: <Galerie /> },
          { path: "/avis", element: <Avis /> },
          { path: "/faq", element: <Faq /> },
          { path: "/contact", element: <Contact /> },
          { path: "/mentions-legales", element: <MentionsLegales /> },
          { path: "/politique-de-confidentialite", element: <PolitiqueConfidentialite /> },
          { path: "/politique-de-cookies", element: <PolitiqueCookies /> },
        ],
      },
      { path: "/dashboard", element: withSuspense(<ProtectedRoute><Index /></ProtectedRoute>) },
      { path: "/book/:slug", element: <BookingPage /> },
      { path: "/reservation/modify/:token", element: withSuspense(<ModifyReservationPage />) },
      { path: "/reservation/cancel/:token", element: withSuspense(<CancelReservationPage />) },
      { path: "/email-preview", element: withSuspense(<EmailPreviewPage />) },
      { path: "/email-preview-thankyou", element: withSuspense(<ThankYouEmailPreviewPage />) },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;
