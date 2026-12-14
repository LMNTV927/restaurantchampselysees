# Correction : des réservations à des heures où le restaurant est fermé

## Cause trouvée
Personne n'a réservé à 14h par le site. Les formulaires (liens /book/…, page de modification du client, fenêtre du dashboard) refusent bien tout horaire en dehors de 17h–5h.
Les 4 réservations hors horaires qui sont en base viennent toutes de l'import automatique de Google Agenda, avec la source « IA » :
- 25/12 à 14:00 (réveillon de Noël), ajoutée le 13/12
- 04/12 à 14:00
- 02/11 à 13:33
- 12/09 à 13:00

L'import lit l'heure de l'événement dans l'agenda et l'enregistre telle quelle, sans contrôler les horaires d'ouverture. Si l'événement est créé dans l'agenda à 14h (souvent l'heure à laquelle quelqu'un l'a noté, ou une heure mal lue), la réservation arrive à 14h dans le dashboard. Les imports OpenTable/Yahoo/TheFork n'ont pas ce contrôle non plus.

## Correction durable
1. Garde dans la base : plus aucune réservation, quelle que soit sa provenance, ne peut être enregistrée ou modifiée avec un horaire hors 17h–5h. C'est la barrière qui empêche le problème de revenir, même si un nouvel import est ajouté plus tard.
2. Imports Google Agenda, OpenTable, Yahoo et TheFork : une réservation hors horaires n'est pas perdue. Elle est enregistrée à 17h, avec une note « Heure d'origine : 14:00 – à vérifier », pour que l'équipe rappelle le client (choix à confirmer avec vous, voir la question).
3. La réservation du 25/12 à 14:00 est passée à 17:00 avec la même note. Les 3 anciennes, déjà passées, ne changent pas.

## Vérification
- Test automatique de la règle 17h–5h (16:30 refusé, 17:00 accepté, 05:00 accepté, 05:30 refusé), et du passage d'une heure hors horaires à 17h avec la note.
- Essai dans la base : tenter d'enregistrer une réservation à 14:00 est refusé.

## Détails techniques
- Migration : fonction `is_valid_reservation_time(text)` + trigger BEFORE INSERT/UPDATE OF reservation_time sur `reservations` qui lève une exception (trigger plutôt que CHECK pour ne pas bloquer les 3 lignes passées).
- `_shared/reservationHours.ts` : `normalizeImportedTime(time) -> { time, note? }`, utilisé par `sync-google-calendar`, `sync-yahoo-opentable`, `ingest-opentable-email`, `manual-opentable-import`.
- Mise à jour ponctuelle de la ligne 01c382eb (25/12).
- Rien ne change au parcours /book/:slug ni au tracking.
