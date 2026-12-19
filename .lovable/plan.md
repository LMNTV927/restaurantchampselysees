# Pied de page et pages légales

## Objectif
Créer deux pages distinctes, « Politique de confidentialité » et « Politique de cookies », puis réorganiser le pied de page sans modifier les réservations ni le suivi Google Ads.

## 1. Réorganiser le pied de page
Le pied de page actuel mélange les liens internes avec « Nos sites » et propose un seul lien « Mentions légales & Confidentialité » en bas.

Le remplacer par des sections clairement séparées :
- **Menu** : reprendre tous les liens internes déjà présents, y compris les liens anniversaire, afterwork, privatisation, EVJF et soirée d'entreprise.
- **Nos sites** : uniquement les trois liens externes demandés, ouverts dans un nouvel onglet : `https://princepalace.fr`, `https://chicha-champs-élysees.fr` et `https://club-champselysees.fr/`.
- **Pages légales** : « Mentions légales », « Politique de confidentialité » et « Politique de cookies ».
- Conserver « Nous rejoindre », les coordonnées, les réseaux sociaux et le copyright.

Adapter la disposition à l'ordinateur et au téléphone, en conservant les couleurs et le style actuels.

## 2. Créer les deux pages
### Politique de confidentialité — `/politique-de-confidentialite`
Présenter l'identité de SAS JAS, les coordonnées de contact, les informations recueillies pour les réservations, leur utilisation, les destinataires, les durées de conservation et les droits des clients.

Reprendre les règles sur les allergies : facultatives, accord explicite, consultation par l'équipe, absence des e-mails et SMS et effacement automatique des informations et de l'accord pour les réservations passées. Ne pas modifier cette automatisation.

Décrire Lovable Cloud, Resend et Twilio sans ajouter d'affirmation non vérifiée sur leurs garanties ou leurs transferts de données. Vérifier les informations officielles nécessaires avant rédaction.

### Politique de cookies — `/politique-de-cookies`
Expliquer distinctement :
- le cookie strictement nécessaire de l'hébergement ;
- CookieYes et la gestion du choix ;
- Google Ads, les cookies publicitaires et les paramètres d'attribution conservés dans le navigateur ;
- les statistiques de visites Lovable, qui n'utilisent pas de cookies et n'identifient pas les visiteurs.

Les réglages lus indiquent que les statistiques de visites et le suivi des clics sont activés. Décrire les données recueillies, les durées de conservation et ajouter le lien vers la politique de confidentialité de Lovable.

Avant de décrire l'effet du refus, vérifier dans le navigateur si CookieYes transmet effectivement le choix à Google Consent Mode. Ne pas promettre que toutes les statistiques attendent l'accord : les statistiques de base sont comptées indépendamment de ce choix. Ne pas inventer de durée de conservation du choix ni de cookie Google.

Expliquer comment rouvrir les préférences avec le contrôle réellement disponible, après vérification. Aucun changement de bannière ni de réglage analytique n'est prévu.

## 3. Articuler les mentions légales
Conserver l'identité de l'éditeur, l'hébergement, les CGU et les informations existantes. Ajouter des liens vers les deux pages dédiées et harmoniser les explications sur la confidentialité et les cookies pour éviter les contradictions.

Le lien « En savoir plus : confidentialité » du formulaire de réservation continue à ouvrir `/mentions-legales` ; cette page permettra de rejoindre la nouvelle politique. Le formulaire lui-même reste inchangé.

## Détails techniques
- Créer deux pages dans `src/pages/site`, avec le composant `Seo` existant.
- Ajouter leurs routes publiques dans `src/App.tsx`, `src/lib/publicRoutes.ts` et leurs métadonnées dans `src/lib/seoMetadata.ts`.
- Conserver le pré-rendu par dossiers, une canonical propre à chaque page et l'inclusion dans le sitemap généré.
- Vérifier les dates automatiques dans `src/lib/pageLastmod.json` pour les pages concernées.
- Ne modifier ni `index.html`, ni le déclenchement des conversions, ni l'attribution des réservations, ni les cinq étapes, ni le dashboard.
- Aucune modification des données ou de la structure de Lovable Cloud.

## Vérifications
- Essayer tous les liens du pied de page, sur ordinateur et téléphone, et vérifier l'absence de débordement.
- Vérifier l'ouverture des deux nouvelles pages directement et depuis le pied de page.
- Vérifier leurs titres, leurs canonical, leur pré-rendu et leur présence dans le sitemap avec une date de mise à jour.
- Exécuter les tests SEO existants et contrôler les erreurs de compilation.

Les textes décriront le fonctionnement vérifié du site, sans prétendre certifier sa conformité juridique.
