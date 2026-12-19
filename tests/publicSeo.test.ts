import { describe, expect, it } from "bun:test";
import { MAX_PRERENDER_PAGES, PUBLIC_PAGES, PUBLIC_PAGE_PATHS, isPublicPagePath } from "../src/lib/publicRoutes";
import { PAGE_METADATA } from "../src/lib/seoMetadata";

const PRIVATE_PATHS = [
  "/dashboard",
  "/login",
  "/book/google-ads",
  "/reservation/modify/test-token",
  "/reservation/cancel/test-token",
  "/email-preview",
  "/email-preview-thankyou",
];

describe("routes publiques pré-rendues", () => {
  it("contient les 42 pages publiques, dont les deux politiques, sans doublon", () => {
    expect(PUBLIC_PAGES).toHaveLength(42);
    expect(new Set(PUBLIC_PAGE_PATHS).size).toBe(42);
    expect(PUBLIC_PAGE_PATHS).toContain("/politique-de-confidentialite");
    expect(PUBLIC_PAGE_PATHS).toContain("/politique-de-cookies");
    expect(PUBLIC_PAGES.length).toBeLessThanOrEqual(MAX_PRERENDER_PAGES);
  });

  it("exclut toutes les routes privées et utilitaires", () => {
    for (const path of PRIVATE_PATHS) {
      expect(PUBLIC_PAGE_PATHS).not.toContain(path);
      expect(isPublicPagePath(path)).toBe(false);
    }
  });

  it("accepte les slashs finaux uniquement pour retrouver une page publique", () => {
    expect(isPublicPagePath("/restaurant/")).toBe(true);
    expect(isPublicPagePath("/")).toBe(true);
  });

  it("possède une source de page pour chaque route", () => {
    for (const page of PUBLIC_PAGES) {
      expect(page.source).toMatch(/^src\/pages\/site\/[A-Za-z]+\.tsx$/);
    }
  });
});

describe("métadonnées des pages publiques", () => {
  it("couvre exactement toutes les routes publiques", () => {
    expect(Object.keys(PAGE_METADATA).sort()).toEqual([...PUBLIC_PAGE_PATHS].sort());
  });

  it("utilise un title unique de 60 caractères maximum", () => {
    const titles = Object.values(PAGE_METADATA).map((metadata) => metadata.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) {
      expect(title.length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(60);
    }
  });

  it("utilise une description unique de 140 à 155 caractères", () => {
    const descriptions = Object.values(PAGE_METADATA).map((metadata) => metadata.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const description of descriptions) {
      expect(description.length).toBeGreaterThanOrEqual(140);
      expect(description.length).toBeLessThanOrEqual(155);
    }
  });
});
