import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const sitemap = readFileSync(path.join(dist, "sitemap.xml"), "utf8");
if (!sitemap.includes("<lastmod>")) throw new Error("sitemap: aucun lastmod");
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const errors = [];

const decode = (value) => value
  .replaceAll("&amp;", "&")
  .replaceAll("&quot;", '"')
  .replaceAll("&#x27;", "'")
  .replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">");

const count = (html, pattern) => (html.match(pattern) || []).length;
const oneMeta = (html, pattern, label, route) => {
  const matches = [...html.matchAll(pattern)];
  if (matches.length !== 1) {
    errors.push(`${route}: ${label} apparaît ${matches.length} fois`);
    return "";
  }
  return decode(matches[0][1]);
};

const catalog = readFileSync("src/lib/publicRoutes.ts", "utf8");
const expectedPaths = [...catalog.matchAll(/\{ path: "([^"]+)", source:/g)].map((match) => match[1]);
if (locations.length !== expectedPaths.length) errors.push(`sitemap: ${locations.length} URL au lieu de ${expectedPaths.length}`);
if (JSON.stringify(locations.map((location) => new URL(location).pathname).sort()) !== JSON.stringify([...expectedPaths].sort())) {
  errors.push("sitemap: les URL ne correspondent pas au catalogue public");
}
if (locations.length > 100) errors.push("sitemap: plafond de génération dépassé");

for (const location of locations) {
  const route = new URL(location).pathname;
  const file = path.join(dist, route === "/" ? "index.html" : `${route.slice(1)}/index.html`);
  if (!existsSync(file)) {
    errors.push(`${route}: HTML absent (${file})`);
    continue;
  }

  const html = readFileSync(file, "utf8");
  const title = oneMeta(html, /<title\b[^>]*>(.*?)<\/title>/g, "title", route);
  const description = oneMeta(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"[^>]*>/g, "description", route);
  const canonical = oneMeta(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"[^>]*>/g, "canonical", route);
  const ogTitle = oneMeta(html, /<meta[^>]+property="og:title"[^>]+content="([^"]*)"[^>]*>/g, "og:title", route);
  const ogDescription = oneMeta(html, /<meta[^>]+property="og:description"[^>]+content="([^"]*)"[^>]*>/g, "og:description", route);
  const ogUrl = oneMeta(html, /<meta[^>]+property="og:url"[^>]+content="([^"]*)"[^>]*>/g, "og:url", route);
  const ogImage = oneMeta(html, /<meta[^>]+property="og:image"[^>]+content="([^"]*)"[^>]*>/g, "og:image", route);

  if (title.length > 60) errors.push(`${route}: title de ${title.length} caractères`);
  if (description.length < 140 || description.length > 155) errors.push(`${route}: description de ${description.length} caractères`);
  if (canonical !== location) errors.push(`${route}: canonical ${canonical} au lieu de ${location}`);
  if (ogUrl !== location) errors.push(`${route}: og:url ${ogUrl} au lieu de ${location}`);
  if (ogTitle !== title) errors.push(`${route}: og:title différent du title`);
  if (ogDescription !== description) errors.push(`${route}: og:description différente de la description`);
  if (ogImage !== "https://restaurantchampselysees.fr/prince-palace-og.png") errors.push(`${route}: og:image inattendue`);
  if (count(html, /<h1\b/g) !== 1) errors.push(`${route}: ${count(html, /<h1\b/g)} H1`);
  if (count(html, /<p\b/g) < 1) errors.push(`${route}: aucun paragraphe pré-rendu`);
  if (count(html, /<a\b[^>]*\bhref=/g) < 1) errors.push(`${route}: aucun lien avec href`);

  const images = html.match(/<img\b[^>]*>/g) || [];
  if (images.some((image) => !/\balt="[^"]+"/.test(image))) errors.push(`${route}: image sans alt`);
  if (!html.includes('id="root"')) errors.push(`${route}: conteneur root absent`);
  if (html.includes(">Chargement...</div></main>")) errors.push(`${route}: seul le chargement différé a été rendu`);
  if (!html.includes("AW-17923951263")) errors.push(`${route}: Google Ads absent`);
  if (!html.includes("cdn-cookieyes.com")) errors.push(`${route}: CookieYes absent`);
}

const home = readFileSync(path.join(dist, "index.html"), "utf8");
for (const expected of ['"@type":"Restaurant"', '"name":"Prince Palace"', '"streetAddress":"76 Avenue des Champs-Élysées"', '"postalCode":"75008"', '"telephone":"+33159133268"']) {
  if (!home.includes(expected)) errors.push(`accueil: JSON-LD Restaurant incomplet (${expected})`);
}

const anniversary = readFileSync(path.join(dist, "anniversaire-restaurant-paris/index.html"), "utf8");
for (const expected of ['"@type":"Article"', '"@type":"FAQPage"']) {
  if (!anniversary.includes(expected)) errors.push(`anniversaire: données structurées absentes (${expected})`);
}

const notFound = readFileSync((existsSync(path.join(dist, "404.html")) ? path.join(dist, "404.html") : path.join(dist, "404/index.html")), "utf8");
if (!notFound.includes("Cette page est introuvable")) errors.push("404: contenu dédié absent");
if (!notFound.includes("noindex, nofollow")) errors.push("404: noindex absent");

for (const privateFile of ["dashboard.html", "login.html", "email-preview.html", "email-preview-thankyou.html", "dashboard/index.html", "login/index.html"]) {
  if (existsSync(path.join(dist, privateFile))) errors.push(`${privateFile}: route privée pré-rendue`);
}

for (const match of sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(match[1])) errors.push(`sitemap: lastmod invalide (${match[1]})`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Pré-rendu vérifié : ${locations.length} pages publiques, 404, métadonnées, contenu, images, liens, JSON-LD et sitemap.`);
