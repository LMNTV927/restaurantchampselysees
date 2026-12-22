# Étaler les arrivées des groupes le samedi

## Ce que montrent vos réservations

Sur les 17 derniers samedis, les groupes de 7 personnes et plus se concentrent sur trois créneaux :

```text
20h00   5 groupes      21h30  16 groupes      23h00   1 groupe
20h30   6 groupes      22h00  11 groupes      23h30   2 groupes
21h00  14 groupes      22h30   4 groupes      00h00   3 groupes
```

Il y a régulièrement deux ou trois groupes sur la même demi-heure (exemples : 15 + 10 + 8 personnes à 21h, 13 + 12 + 7 à 21h30). Avec le retard habituel, tous arrivent ensemble vers 22h30–23h.

La méthode retenue est celle utilisée par les restaurants qui gèrent ce problème : limiter le nombre d'arrivées par demi-heure, et non le nombre de places dans la soirée.

## La règle proposée

Elle s'applique uniquement le samedi, uniquement aux groupes de 7 personnes et plus, et uniquement aux réservations faites en ligne par les clients.

1. Dernier créneau à 22h. Pour un groupe, les créneaux 22h30, 23h, 23h30 et minuit ne sont plus proposés. Les créneaux Club (à partir de 00h30) restent ouverts.
2. Deux groupes maximum par créneau. Dès que deux groupes de 7 personnes et plus sont enregistrés sur une demi-heure, ce créneau disparaît de la liste pour les groupes suivants.
3. Un très grand groupe prend le créneau entier. Un groupe de 15 personnes et plus compte pour deux : aucun autre groupe ne peut réserver à la même demi-heure.
4. Toutes les réservations comptent : site, OpenTable, TheFork et ajouts manuels de l'équipe. Les réservations annulées ne comptent pas.

Les tables de 1 à 6 personnes ne voient aucun changement, ni les autres jours de la semaine.

## Ce que voit le client

- Le formulaire demande le nombre de personnes avant l'heure (Date, puis Convives, puis Heure), pour afficher les bons créneaux selon la taille du groupe. Cet ordre s'applique tous les jours.
- Un créneau complet ou trop tardif est simplement retiré de la liste : aucune mention « indisponible » ou « complet ».
- Les créneaux les moins chargés portent la mention « Conseillé », pour orienter les groupes vers des heures différentes.
- Une ligne discrète précise : « Le samedi, les groupes de 7 personnes et plus réservent jusqu'à 22h. »
- Si tous les créneaux de restauration sont pris, le client voit les créneaux Club et une invitation à appeler le restaurant, pour ne pas perdre la réservation.
- La même règle s'applique quand un client déplace sa réservation ou augmente son nombre de convives depuis son lien de modification.

## Ce qui ne change pas

- L'équipe garde la main : ajout et modification manuels dans le dashboard sans aucune restriction.
- Les réservations déjà enregistrées sont conservées, même sur un créneau désormais complet (exemple : samedi 16 janvier 2027 à 22h, déjà deux groupes de 15 et 9).
- Les liens de réservation, le suivi publicitaire, les horaires, les allergies et la fermeture du 31 décembre ne sont pas touchés.

## À savoir

- Il s'agit d'une règle fixe et prévisible, pas d'une intelligence artificielle qui décide seule : c'est plus fiable, et vous savez toujours pourquoi un créneau a disparu.
- La règle étale les heures réservées ; elle ne peut pas empêcher un groupe d'arriver en retard.
- OpenTable et TheFork ne peuvent pas être bloqués depuis votre site : leurs groupes sont comptés, mais pas refusés.

## Détails techniques

- `src/lib/bookingRules.ts` et `supabase/functions/_shared/bookingRules.ts` : constantes (seuil 7, poids 2 à partir de 15, capacité 2 par créneau, dernier créneau 22:00), fonctions pures `isSaturday`, `isGroupBooking`, `slotKey` (arrondi à la demi-heure inférieure, 21:45 compte pour 21:30), `groupWeight`, `getOpenSaturdayGroupSlots(existing, guests)`.
- Nouvelle fonction backend publique `saturday-group-slots` : reçoit date et nombre de convives (validés), lit les réservations non annulées et non doublons de ce samedi, renvoie uniquement la liste des créneaux ouverts et conseillés ; aucune donnée client n'est renvoyée.
- `create-reservation` : refuse une création qui viole la règle (créneau tardif ou complet), avec un message invitant à choisir une autre heure.
- `manage-reservation` : même contrôle seulement si la date, l'heure ou le nombre de convives change ; la réservation elle-même est exclue du comptage.
- `BookingForm.tsx` : ordre des étapes Date, Convives, Heure ; l'heure choisie est effacée si elle n'est plus valable après un changement de date ou de convives.
- `TimeStep.tsx` : filtrage des créneaux et mention « Conseillé » pour un groupe le samedi ; `ModifyReservationPage.tsx` : même filtrage.
- `GuestsStep.tsx` : le minimum de convives lié à l'heure (ancien réveillon Club) est retiré, la date étant fermée en ligne.
- `AddReservationDialog.tsx` et `EditReservationDialog.tsx` : inchangés.
- Tests : dernier créneau à 22h, créneau retiré à deux groupes, groupe de 15 seul sur son créneau, table de 6 jamais limitée, autres jours jamais limités, Club ouvert, annulées ignorées.
- Vérification dans le navigateur sur ordinateur et téléphone, puis appel direct du serveur pour confirmer le refus.

## Idées optionnelles

- Mention dans le mail et le SMS de confirmation des groupes : « Votre table est gardée 15 minutes après l'heure réservée. »
- Repère dans le dashboard quand un créneau du samedi compte déjà deux groupes.
- Chiffres réglables (seuil, nombre de groupes par créneau) depuis le dashboard.
