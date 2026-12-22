# Un assistant du dashboard qui répond vraiment à vos questions

## Ce que j'ai constaté

L'assistant actuel ne peut pas répondre à vos questions, et ce n'est pas seulement une affaire de modèle :

- Il ne consulte pas vos réservations. À chaque question, il reçoit un petit résumé figé des 90 derniers jours : totaux, clics par canal, jours et heures les plus demandés.
- Ce résumé ne contient pas les présences. Il compte les réservations « confirmées » et « annulées », mais ignore « Présent » et « Absent ». Il lui est donc impossible de dire combien de personnes sont réellement venues samedi dernier.
- Il ne voit aucune date précise (sauf aujourd'hui), ni les sources OpenTable, TheFork ou ajout manuel, ni les campagnes publicitaires, ni les clients.
- Il compte aussi les doublons (120 réservations en double dans la base).
- Le modèle est Gemini Flash, rapide mais léger pour de l'analyse.

Votre base contient pourtant tout ce qu'il faut : 2 357 réservations depuis janvier 2026, dont 611 « Présent » et 372 « Absent ».

## Ce que je propose

### 1. Claude Sonnet 5.5 comme cerveau
L'assistant passe sur Claude Sonnet 5.5. Il n'y a pas besoin de connecter votre abonnement Claude : ce modèle est disponible directement dans l'IA intégrée à Lovable, sans clé ni compte à créer. Son usage est compté sur votre usage Lovable, et il coûte plus cher par question que le modèle actuel.

### 2. Un assistant qui va chercher lui-même dans la base
Au lieu d'un résumé figé, l'assistant interroge vos données à chaque question, sur tout l'historique, et recoupe plusieurs recherches si nécessaire :

- Réservations et présences : par date, période, jour de la semaine, heure, taille de groupe, statut (Présent, Absent, Confirmée, Annulée).
- Canaux d'acquisition : clics, réservations, personnes réservées, personnes réellement venues, taux de conversion et taux de présence par canal, avec la distinction Search / PMax et les campagnes.
- Sources : site, OpenTable, TheFork, ajouts manuels, assistant téléphonique.
- Clients : habitués, nombre de venues, absences répétées.
- Comparaisons : une période contre une autre, un samedi contre les précédents.

Exemples de questions auxquelles il saura répondre :
- « Combien de personnes sont réellement venues samedi dernier ? »
- « Quel canal nous apporte le plus de clients qui viennent vraiment ? »
- « Quel est notre taux d'absence le samedi, et sur quels créneaux ? »
- « Quels canaux ont beaucoup de clics mais peu de réservations ? »

### 3. Des chiffres fiables
- Les calculs sont faits par la base, pas par l'IA : l'assistant reçoit des chiffres exacts et les commente.
- Les doublons sont exclus, comme dans le reste du dashboard.
- « Aujourd'hui », « samedi dernier », « la semaine dernière » sont calculés en heure de Paris.
- Chaque réponse indique la période analysée ; si une donnée manque (par exemple des présences pas encore pointées), il le dit au lieu d'inventer.

### 4. Ce qui ne change pas
- Réponses brèves, en français, cinq points maximum, avec « Présent » / « Absent ».
- Arrondis à l'entier pour les pourcentages.
- Réservé à l'équipe connectée (admin et serveur), comme aujourd'hui.
- Lecture seule : l'assistant ne peut ni créer, ni modifier, ni supprimer une réservation.
- Les allergies ne lui sont jamais transmises.
- Aucune modification de la page de réservation ni du suivi des canaux.

### 5. Dans l'écran
- Pendant qu'il cherche, une ligne indique ce qu'il fait (« Analyse des réservations du samedi 19 décembre… »).
- Les suggestions de départ sont remplacées par vos vraies questions (présences du dernier samedi, meilleur canal, taux d'absence, comparaison au mois précédent).

## Étapes

1. Vérifier que Claude Sonnet 5.5 est bien proposé pour votre espace, puis installer l'outil officiel d'appel à l'IA.
2. Construire les recherches en lecture seule (réservations, canaux, clients) avec leurs calculs.
3. Remplacer le fonctionnement de l'assistant : Claude choisit ses recherches, lit les résultats, puis répond.
4. Adapter l'écran : indication de recherche, nouvelles suggestions.
5. Tester : calculs vérifiés automatiquement, puis comparaison des réponses de l'assistant avec les chiffres réels de la base sur vos questions types.

## Détails techniques

- `supabase/functions/ai-assistant/index.ts` : remplacer l'appel `fetch` direct vers `google/gemini-3-flash-preview` par `@lovable.dev/ai-gateway` (`streamMessage`, modèle `anthropic/claude-sonnet-5-5`, surface `messages`), avec types générés dans `supabase/functions/_shared/ai-gateway`. Boucle d'outils côté serveur, bornée en nombre de tours ; gestion des `GatewayError` (crédits, limite de débit) sans relance automatique.
- Outils en lecture seule exposés au modèle, entrées validées par Zod :
  - `reservation_stats` : filtres (dates, jours de semaine, heures, statuts, canal, source, taille de groupe, campagne) et regroupement (jour, jour de semaine, heure, canal, source, campagne, taille de groupe) ; renvoie réservations, personnes, Présent, Absent, annulées, en attente.
  - `channel_performance` : `channel_stats` (clics) croisé avec `reservations` (présences réelles), par période.
  - `list_reservations` : lignes détaillées, plafonnées, sans `allergies`, `modification_token`, `gclid`.
  - `customer_history` : regroupement par téléphone.
- Calculs dans un module pur `supabase/functions/_shared/assistantStats.ts` (testable avec `bun test`), lecture paginée via `fetchAll`, `is_duplicate = true` exclu, dates en `Europe/Paris`.
- Contexte système réduit : date du jour à Paris, liste des canaux et des sources, définitions des statuts (`show` = Présent, `no_show` = Absent), consignes de concision existantes.
- `AssistantSection.tsx` : lecture du nouveau flux (texte + événements « recherche en cours »), nouvelles suggestions.
- Garde `isStaff` conservée ; aucune migration de base nécessaire.
- Tests : `tests/assistantStats.test.ts` (présents = statut `show`, doublons exclus, samedi dernier en heure de Paris, taux arrondis à l'entier).
- Mémoire `features/ai-assistant.md` mise à jour après construction.

## Idées facultatives

- Garder l'historique des conversations d'un jour à l'autre.
- Un bouton « Bilan du week-end » qui pose automatiquement les bonnes questions le lundi.
- Ajouter le fournisseur du modèle à la page de confidentialité, à vérifier selon ce que la page indique déjà.
