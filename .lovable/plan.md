# Revue et compléments des trois pages légales

## Constat

Les trois pages couvrent déjà l'éditeur, l'hébergement, les réservations, les allergies, les prestataires d'e-mails et de SMS, les statistiques Lovable et le consentement CookieYes.

Les principaux compléments concernent la médiation de la consommation, les bases légales, les messages de rappel et de demande d'avis, les réservations importées de plateformes externes et la liste précise des traceurs.

## Compléments proposés

### 1. Mentions légales

- Ajouter une rubrique « Médiation de la consommation » avec le nom, les coordonnées et le site du médiateur choisi par le restaurant.
- Trancher le titre « Mentions légales & CGU » : soit ajouter de véritables conditions d'utilisation et de réservation, soit renommer la page et son titre SEO en « Mentions légales ».
- Ajouter une date de dernière mise à jour.

### 2. Politique de confidentialité

- Présenter les traitements dans un tableau : finalité, données concernées, base légale, destinataires et durée de conservation.
- Mentionner explicitement les e-mails et SMS de rappel avant la visite, ainsi que l'e-mail de remerciement avec demande d'avis Google envoyé après la visite.
- Mentionner les réservations reçues depuis OpenTable ou TheFork et relevées via la boîte e-mail du restaurant, en précisant que certaines données peuvent être reçues de ces plateformes.
- Ajouter Google et CookieYes aux destinataires ou prestataires concernés, en plus de Lovable Cloud, Resend et Twilio.
- Préciser quelles informations sont obligatoires pour réserver, lesquelles sont facultatives et les conséquences d'un champ non renseigné.
- Ajouter les durées de conservation des e-mails de contact et des candidatures, actuellement absentes.
- Ajouter une rubrique sur les éventuels transferts de données hors de l'Union européenne et leurs garanties, après vérification des documentations des prestataires.
- Ajouter le droit de définir des directives sur le sort des données après le décès et rappeler le retrait du consentement lorsque celui-ci est la base légale.

### 3. Politique de cookies

- Ajouter un tableau des cookies et stockages réellement utilisés : nom, fournisseur, finalité et durée.
- Vérifier sur le site publié les cookies CookieYes et Google Ads avant d'inscrire leurs noms et durées.
- Compléter la partie stockage du navigateur avec les clés de session utilisées pour la campagne et la prévention des conversions répétées, en plus des clés `pp_` déjà documentées.
- Conserver les explications existantes sur « Tout rejeter », la réouverture des préférences et l'absence d'expiration automatique des clés `pp_`.

### 4. Cohérence entre les textes et le fonctionnement réel

- La politique annonce une conservation des réservations de trois ans, mais aucune suppression ou anonymisation automatique à trois ans n'a été trouvée dans le code. Prévoir une procédure réelle ou ajuster le texte ; ne pas créer de nouvelle tâche automatique dans la base sans accord.
- Harmoniser la formulation sur les allergies entre les pages : effacement quotidien pour les réservations passées, y compris annulées, plutôt que seulement « le lendemain de votre venue ».

## Informations à obtenir avant rédaction

- Le médiateur de la consommation choisi par SAS JAS.
- La durée de conservation des e-mails de contact et des candidatures.
- Le choix entre de vraies CGU et une page uniquement intitulée « Mentions légales ».
- La procédure retenue pour appliquer la durée de conservation de trois ans.

## Détails techniques

- Modifier uniquement `MentionsLegales.tsx`, `PolitiqueConfidentialite.tsx`, `PolitiqueCookies.tsx` et, si nécessaire, `LegalAnalytics.tsx`.
- Ne modifier ni les routes, ni le pied de page, ni le formulaire de réservation, ni le suivi publicitaire.
- Aucune migration de base de données dans cette intervention.
- Laisser le mécanisme existant mettre à jour les dates de modification des pages.

## Vérifications

- Relire chaque affirmation et la confronter au fonctionnement réel du site.
- Vérifier les liens internes et externes, l'affichage sur ordinateur et téléphone, puis le pré-rendu des trois pages.
- Signaler les points qui restent à valider par un professionnel du droit plutôt que de présenter la revue comme une certification de conformité.

## Sources de référence

- [CNIL — Information des personnes et transparence](https://cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence)
- [CNIL — Exemples de formulaire de collecte](https://cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel)
- [CNIL — Cookies et autres traceurs](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite)
- [DGCCRF — Conseils aux consommateurs et coordonnées du médiateur](https://presse.economie.gouv.fr/17112023/)
