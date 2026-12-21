# Blocage des réservations en ligne du 31 décembre 2026

## Objectif

Empêcher les clients de faire une nouvelle réservation en ligne pour le **31 décembre 2026**, sans bloquer les autres dates.

Le blocage concerne le formulaire public et la modification par le lien client. L’équipe conserve la possibilité d’ajouter ou de modifier manuellement une réservation au 31 décembre dans le dashboard.

Les réservations déjà enregistrées pour cette date restent conservées, visibles et annulables.

## Comportement attendu

- Dans le calendrier public, le 31 décembre 2026 est grisé et non sélectionnable, avec le message : « Les réservations du 31 décembre 2026 sont closes. »
- Le formulaire public ne peut pas avancer ni être envoyé avec cette date, même si elle avait déjà été sélectionnée.
- Le lien client de modification ne permet pas de déplacer une réservation d’une autre date vers le 31 décembre 2026.
- Une réservation déjà prévue au 31 décembre peut encore être gérée sans changer sa date.
- Les fonctions serveur refusent également les requêtes directes visant à créer une réservation en ligne au 31 décembre ou à y déplacer une réservation, afin que le blocage ne dépende pas uniquement de l’affichage.
- Les anciennes règles spécifiques au réveillon — créneau Restauration de 22h30 indisponible et minimum de 30 personnes en Club — sont remplacées par ce blocage complet pour les nouvelles réservations en ligne.

## Ce qui ne change pas

- Aucune autre date n’est bloquée.
- Aucune réservation existante n’est supprimée ou annulée.
- Les ajouts et modifications manuels dans le dashboard restent possibles.
- Les horaires, le nombre de convives, les allergies, les confirmations par e-mail et SMS et les autres règles de réservation restent inchangés.
- Le suivi Google Ads, les canaux et l’attribution ne sont pas modifiés.
- Aucun changement de schéma de base de données n’est nécessaire.

## Détails techniques

- Centraliser le blocage de la date `2026-12-31` dans `src/lib/bookingRules.ts` et son miroir serveur `supabase/functions/_shared/bookingRules.ts`.
- Appliquer cette règle dans `DateStep`, `BookingForm` et `ModifyReservationPage`.
- Faire rejeter la date par `create-reservation` et par `manage-reservation` lors d’un changement de date, puis redéployer ces deux fonctions.
- Pour les modifications, comparer la nouvelle date à la date d’origine afin de ne pas empêcher la gestion des réservations déjà prévues le 31 décembre.
- Ajouter des tests unitaires confirmant que le 31 décembre 2026 est refusé en ligne et que le 30 décembre 2026 comme le 1er janvier 2027 restent autorisés.

## Vérifications

- Vérifier dans le navigateur, sur ordinateur et téléphone, que le 31 décembre est désactivé dans le formulaire public et qu’une autre date reste sélectionnable.
- Vérifier qu’une modification client vers le 31 décembre est refusée.
- Vérifier que les fonctions serveur refusent une création en ligne ou un déplacement vers le 31 décembre, sans créer de réservation de test à cette date.
- Vérifier que les calendriers du dashboard ne sont pas modifiés.
- Exécuter les tests ciblés, le contrôle de types et la vérification du pré-rendu des pages publiques.
