import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { componentTagger } from "lovable-tagger";
import { lastmodPlugin } from "./scripts/lastmodPlugin";
import { MAX_PRERENDER_PAGES, PUBLIC_PAGES, PUBLIC_PAGE_PATHS } from "./src/lib/publicRoutes";

const SITE_ORIGIN = "https://restaurantchampselysees.fr";

function pageLastmod(source: string): string | null {
  try {
    const value = execFileSync("git", ["log", "-1", "--format=%cs", "--", source], {
      cwd: path.resolve(__dirname),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  } catch {
    // Git history unavailable (e.g. hosting build): use the committed snapshot.
  }
  try {
    const snapshot = JSON.parse(readFileSync(path.resolve(__dirname, "src/lib/pageLastmod.json"), "utf8"));
    const value = snapshot[source];
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
  } catch {
    return null;
  }
}

function generateSitemap() {
  if (PUBLIC_PAGES.length > MAX_PRERENDER_PAGES) {
    throw new Error(`Pré-rendu limité à ${MAX_PRERENDER_PAGES} pages.`);
  }

  const entries = PUBLIC_PAGES.map((page) => {
    const lastmod = pageLastmod(page.source);
    return [
      "  <url>",
      `    <loc>${SITE_ORIGIN}${page.path}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      "  </url>",
    ].filter(Boolean).join("\n");
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
  writeFileSync(path.resolve(__dirname, "dist/sitemap.xml"), xml, "utf8");
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), lastmodPlugin(path.resolve(__dirname))].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssgOptions: {
    dirStyle: "nested",
    concurrency: 4,
    includedRoutes: () => {
      const routes = [...PUBLIC_PAGE_PATHS, "/404"];
      if (routes.length > MAX_PRERENDER_PAGES) {
        throw new Error(`Pré-rendu limité à ${MAX_PRERENDER_PAGES} pages.`);
      }
      return routes;
    },
    onFinished: generateSitemap,
  },
}));
