# Pré-rendu et indexation des pages publiques

## Objectif
Servir chaque page publique avec son contenu et ses métadonnées déjà présents dans le HTML, sans changer le design, les textes visibles, les réservations ni le suivi Google Ads.

## Travaux

1. **Pré-rendu statique**
   - Ajouter `vite-react-ssg` dans sa version compatible avec React 18 et Vite 5.
   - Convertir le démarrage React Router en routes compatibles SSG, avec hydratation côté navigateur.
   - Pré-rendre uniquement les 33 routes publiques du sitemap ; exclure connexion, dashboard, réservation, gestion personnelle et aperçus d’e-mails.
   - Conserver les imports différés des pages privées et le chargement du tunnel `/book/*` sans en modifier le code.

2. **Métadonnées propres à chaque page**
   - Conserver `Seo` avec `react-helmet-async` et faire remonter ses balises dans le HTML généré.
   - Ajuster uniquement les titres de plus de 60 caractères et les descriptions hors de la plage 140–155 caractères, sans duplication.
   - Générer canonical et `og:url` en absolu, sans slash final sauf pour l’accueil.
   - Ajouter à chaque page `og:title`, `og:description` et l’image de partage existante du Prince Palace en 1200 × 630.

3. **Contenu et données structurées**
   - Contrôler dans le HTML généré un seul H1, les paragraphes, les images avec `alt` et les liens internes en vrais `<a href>`.
   - Corriger uniquement les défauts de structure ou d’accessibilité qui empêcheraient ce rendu.
   - Conserver les JSON-LD Article/FAQPage existants et vérifier le JSON-LD Restaurant de l’accueil : nom, adresse du 76 avenue des Champs-Élysées et téléphone demandés.

4. **Sitemap et page introuvable**
   - Centraliser la liste des routes publiques pour alimenter le pré-rendu et générer `sitemap.xml` automatiquement à chaque build.
   - Exclure toutes les routes privées et utilitaires.
   - Ajouter `lastmod` uniquement à partir de la date du dernier changement Git propre au fichier de la page ; ne jamais utiliser la date du build. Omettre la balise si cette source n’est pas disponible.
   - Pré-rendre une page 404 dédiée en `noindex`, avec lien de retour, tout en conservant la route `*` pour les URL inconnues. Le code de statut HTTP dépendra de l’hébergement statique.

5. **Vérifications**
   - Ajouter des tests sur la liste des routes, l’exclusion des pages privées, les canonicals et les limites/uniqueness des métadonnées.
   - Construire le site puis examiner les 33 HTML générés : contenu texte, H1 unique, titres/descriptions/canonicals/OG, images, liens et JSON-LD.
   - Ouvrir plusieurs pages et une URL inconnue dans le navigateur pour vérifier hydratation, navigation et absence d’erreurs.
   - Vérifier que les balises Google Ads `AW-17923951263`, CookieYes et la capture des campagnes restent présentes et qu’aucun fichier `/book/*`, de réservation ou de tracking n’est modifié.

## Détails techniques
- Sortie SSG plafonnée par une constante de sécurité très inférieure aux limites de publication.
- HTML généré en fichiers `<route>.html` compatibles avec l’hébergement statique actuel.
- `public/sitemap.xml` devient un artefact généré au build, afin d’éviter toute divergence avec les routes.
- La publication reste nécessaire pour que le domaine public serve les nouveaux HTML.
