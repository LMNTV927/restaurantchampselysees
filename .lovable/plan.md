# Réservations enregistrées à la mauvaise date

## Ce que j'ai trouvé

Deux causes confirmées dans le code et dans vos réservations.

### 1. Décalage d'un jour pour les clients dont le téléphone n'est pas à l'heure de Paris

Quand un client réserve depuis un appareil réglé sur un fuseau en avance sur Paris (Turquie, Israël, Golfe, Asie…), le formulaire enregistre **la veille** du jour choisi. L'écran de confirmation, l'e-mail et le SMS affichent pourtant le bon jour : c'est exactement l'écart dont les clients se plaignent.

Preuve dans la base : deux réservations en ligne sont enregistrées la veille du jour où elles ont été prises, ce qui est impossible depuis le calendrier. Elles viennent de numéros +90 (Turquie) et +972 (Israël). Pour une date future, le décalage est invisible, donc d'autres réservations sont probablement touchées.

- 159 réservations en ligne viennent d'un numéro d'un pays en avance sur Paris.
- 37 d'entre elles sont à venir et encore confirmées.

Le même défaut existe sur la page où le client modifie sa réservation.

### 2. Réservations OpenTable de janvier 2027 rangées en janvier 2026

Quand l'e-mail OpenTable n'indique pas l'année, l'import prend l'année en cours. Quatre réservations reçues en décembre pour les 2, 9 et 15 janvier sont enregistrées en **2026 au lieu de 2027** (trois confirmées, une annulée). Elles n'apparaissent donc pas dans les réservations à venir.

## Ce que je vais faire

1. **Enregistrer exactement le jour cliqué** dans le calendrier, quel que soit le fuseau de l'appareil, à la réservation et à la modification par le client.
2. **Utiliser cette même date** pour l'écran de confirmation, l'e-mail et le SMS, pour qu'ils ne puissent plus différer de ce qui est enregistré.
3. **Garde-fou côté serveur** : refuser une date mal formée ou déjà passée, au lieu de l'enregistrer en silence.
4. **Import OpenTable / TheFork** : sans année dans l'e-mail, choisir la prochaine occurrence de la date plutôt que l'année en cours.
5. **Corriger les quatre réservations OpenTable** de janvier 2026 vers janvier 2027.
6. **Vous remettre la liste des 37 réservations à venir à contrôler** (nom, téléphone, date et heure enregistrées), car rien ne permet de savoir avec certitude lesquelles sont décalées : je ne les modifierai pas automatiquement.
7. **Appliquer la même correction** aux fenêtres « Ajouter » et « Modifier » du dashboard, qui utilisent le même calcul.

Rien d'autre ne change : règles du samedi, horaires, fermetures des 24 et 31 décembre, suivi des canaux et des annonces.

## Vérification

- Réservation simulée avec un appareil réglé sur Dubaï, Tokyo, Paris et New York : le jour enregistré doit être le jour cliqué, y compris pour « aujourd'hui ».
- Même essai sur la page de modification.
- Tests automatiques sur le calcul de la date et sur l'année des e-mails OpenTable (décembre → janvier).
- Contrôle dans la base que les quatre réservations sont bien en janvier 2027.

## Détails techniques

- `BookingForm.tsx` et `ModifyReservationPage.tsx` : remplacer `date.toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' })` (un minuit local converti à Paris recule d'un jour à l'est) par `bookingDateKey(date)`, déjà utilisé pour les règles ; construire le libellé long à partir de cette clé (`T12:00:00Z`, `timeZone: 'UTC'`). C'est la seule modification du parcours `/book/:slug`, demandée ici explicitement ; le tracking n'est pas touché.
- `AddReservationDialog.tsx`, `EditReservationDialog.tsx` : même remplacement.
- `create-reservation`, `manage-reservation` : valider `^\d{4}-\d{2}-\d{2}$` et une date réelle ; refuser une date antérieure à la veille en heure de Paris (tolérance d'un jour pour les appareils en retard sur Paris). Dans `manage-reservation`, seulement si la date change.
- `_shared/opentable-parser.ts` : `parseDate(text, now)` ; sans année, si la date tombe plus de 60 jours avant `now`, prendre l'année suivante.
- Correction des données : mise à jour des quatre lignes OpenTable par leurs identifiants.
- Tests : `tests/bookingDateKey.test.ts`, `tests/opentableParser.test.ts`.

## Idées facultatives

- Pour les créneaux après minuit (265 réservations en ligne entre 0h et 5h), préciser dans la confirmation « nuit du samedi au dimanche » pour éviter toute ambiguïté sur le jour.
