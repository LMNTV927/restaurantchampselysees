import { ViteReactSSG } from "vite-react-ssg";
import { createRoot as createBrowserRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./App";
import "./index.css";
import { captureCampaignParams } from "./lib/campaignTracking";
import { isPublicPagePath } from "./lib/publicRoutes";

// Le serveur utilise le pré-rendu SSG. Le navigateur n'hydrate que la route
// publique réellement présente dans le HTML ; les routes privées repartent d'un rendu client.
export const createRoot = typeof window === "undefined"
  ? ViteReactSSG({ routes, basename: import.meta.env.BASE_URL })
  : undefined;

if (typeof window !== "undefined") {
  const RELOAD_KEY = "chunk-reload-at";
  const reloadOnce = () => {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last > 10000) {
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
    }
  };

  window.addEventListener("vite:preloadError", (event) => {
    event.preventDefault();
    reloadOnce();
  });
  window.addEventListener("unhandledrejection", (event) => {
    const message = String((event.reason && event.reason.message) || event.reason || "");
    if (/Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module/i.test(message)) {
      reloadOnce();
    }
  });

  captureCampaignParams();

  const container = document.getElementById("root");
  if (container) {
    const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
    const app = (
      <HelmetProvider>
        <RouterProvider router={router} />
      </HelmetProvider>
    );

    if (isPublicPagePath(window.location.pathname) && container.hasAttribute("data-server-rendered")) {
      hydrateRoot(container, app);
    } else {
      createBrowserRoot(container).render(app);
    }
  }
}
