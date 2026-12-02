import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Seo } from "@/components/Site/Seo";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <Seo
        title="Page introuvable | Prince Palace"
        description="La page demandée est introuvable. Revenez à l'accueil du Prince Palace pour découvrir le restaurant et réserver votre table aux Champs-Élysées."
        path={location.pathname}
        noindex
      />
      <div className="text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.25em] text-primary">Erreur 404</p>
        <h1 className="mb-4 font-playfair text-4xl sm:text-5xl">Cette page est introuvable</h1>
        <p className="mb-8 text-muted-foreground">Le Prince Palace vous attend sur sa page d'accueil.</p>
        <a href="/" className="pill inline-block">
          Revenir à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;
