# Étaler les arrivées des groupes le samedi (règle progressive)

## Ce que montrent les trois derniers samedis

Groupes de 6 personnes et plus, hors annulations :

```text
Samedi 5 déc.    21h00 : 15 + 10 + 8      21h30 : 13 + 6          22h00 : 12 + 7
Samedi 12 déc.   21h00 : 17 + 12 + 6      21h30 : 13 + 12 + 7 + 6
Samedi 19 déc.   21h00 : 16 + 10          21h30 : 11 + 9 + 9      22h30 : 6     23h30 : 7
```

Deux constats :

- Sur ces trois samedis, un seul groupe a réservé après 22h30 (7 personnes à 23h30). Interdire les heures tardives seul ne changerait donc presque rien.
- Le vrai bouchon est à 21h et 21h30 : trois ou quatre groupes sur la même demi-heure, et entre 113 et 141 personnes réservées de 21h à 22h30 pour 100 places assises.

## Proposition : trois paliers

Le palier 1 est mis en place maintenant. Les paliers 2 et 3 ne sont activés que si vous le demandez, après avoir observé deux ou trois samedis.

### Palier 1 (maintenant)

Uniquement le samedi, uniquement pour les groupes de 6 personnes et plus, uniquement pour les réservations en ligne.

1. Dernier créneau à 22h30. Les créneaux 23h, 23h30 et minuit ne sont plus proposés aux groupes. Les créneaux Club (à partir de 00h30) restent ouverts.
2. Deux groupes maximum par demi-heure. Dès que deux groupes de 6 personnes et plus sont enregistrés sur un créneau, il disparaît de la liste pour les groupes suivants. C'est cette limite, que vous avez vous-même fixée, qui règle le bouchon de 21h–21h30.

Effet sur les trois derniers samedis : quatre groupes auraient été orientés vers 20h30, 22h ou 22h30 au lieu de s'ajouter à 21h ou 21h30. Aucun n'aurait été refusé.

### Palier 2 (si ce n'est pas suffisant)

Un groupe de 15 personnes et plus occupe seul son créneau : aucun autre groupe à la même demi-heure.

### Palier 3 (si ce n'est toujours pas suffisant)

Dernier créneau des groupes avancé à 22h, et limite en nombre de personnes par demi-heure, calculée sur vos 100 places assises.

## Ce que voit le client

- Le formulaire demande le nombre de personnes avant l'heure (Date, puis Convives, puis Heure), pour afficher les bons créneaux selon la taille du groupe. Cet ordre s'applique tous les jours.
- Un créneau complet ou trop tardif est simplement retiré : aucune mention « indisponible » ou « complet ».
- Les créneaux les moins chargés portent la mention « Conseillé », pour orienter les groupes vers des heures différentes.
- Si tous les créneaux de restauration sont pris, le client voit les créneaux Club et une invitation à appeler le restaurant, pour ne pas perdre la réservation.
- La même règle s'applique quand un client déplace sa réservation ou augmente son nombre de convives depuis son lien de modification.

## Ce qui ne change pas

- Les tables de 1 à 5 personnes et tous les autres jours de la semaine.
- L'équipe garde la main : ajout et modification manuels dans le dashboard sans restriction.
- Les réservations déjà enregistrées sont conservées, même sur un créneau désormais complet.
- Les liens de réservation, le suivi publicitaire, les horaires, les allergies et la fermeture du 31 décembre.

## À savoir

- Toutes les réservations comptent dans la limite : site, OpenTable, TheFork et ajouts manuels. OpenTable et TheFork ne peuvent pas être bloqués depuis votre site : leurs groupes sont comptés, mais pas refusés.
- C'est une règle fixe et prévisible, pas une intelligence artificielle qui décide seule : vous savez toujours pourquoi un créneau a disparu.
- La règle étale les heures réservées ; elle ne peut pas empêcher un groupe d'arriver en retard.

## Détails techniques

- `src/lib/bookingRules.ts` et `supabase/functions/_shared/bookingRules.ts` : constantes regroupées (seuil 6, capacité 2 groupes par créneau, dernier créneau 22:30), de sorte que les paliers 2 et 3 ne demandent qu'un changement de valeurs ; fonctions pures `isSaturday`, `isGroupBooking`, `slotKey` (arrondi à la demi-heure inférieure, 21:45 compte pour 21:30), `getOpenSaturdayGroupSlots(existing, guests)`.
- Nouvelle fonction backend publique `saturday-group-slots` : reçoit date et nombre de convives (validés), lit les réservations non annulées et non doublons de ce samedi, renvoie uniquement la liste des créneaux ouverts et conseillés ; aucune donnée client n'est renvoyée.
- `create-reservation` : refuse une création qui viole la règle, avec un message invitant à choisir une autre heure.
- `manage-reservation` : même contrôle seulement si la date, l'heure ou le nombre de convives change ; la réservation elle-même est exclue du comptage.
- `BookingForm.tsx` : ordre des étapes Date, Convives, Heure ; l'heure choisie est effacée si elle n'est plus valable après un changement de date ou de convives.
- `TimeStep.tsx` et `ModifyReservationPage.tsx` : filtrage des créneaux et mention « Conseillé » pour un groupe le samedi.
- `GuestsStep.tsx` : le minimum de convives lié à l'heure (ancien réveillon Club) est retiré, la date étant fermée en ligne.
- `AddReservationDialog.tsx` et `EditReservationDialog.tsx` : inchangés.
- Tests : dernier créneau à 22h30, créneau retiré à deux groupes, table de 5 jamais limitée, autres jours jamais limités, Club ouvert, annulées ignorées.
- Vérification dans le navigateur sur ordinateur et téléphone, puis appel direct du serveur pour confirmer le refus.

## Idées optionnelles

- Mention dans le mail et le SMS de confirmation des groupes : « Votre table est gardée 15 minutes après l'heure réservée. »
- Repère dans le dashboard quand un créneau du samedi compte déjà deux groupes.
