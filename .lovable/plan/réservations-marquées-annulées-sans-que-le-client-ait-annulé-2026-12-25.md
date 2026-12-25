# Réservations marquées « annulées » sans que le client ait annulé

## Ce que la recherche a montré

J'ai passé en revue tout ce qui peut passer une réservation en « annulée ». Il n'existe que quatre chemins, et aucun ne s'exécute tout seul sur les réservations en ligne :

1. Le bouton « Annuler » du dashboard (équipe).
2. Le lien « Annuler » reçu par le client, suivi d'un clic sur « Confirmer l'annulation ».
3. Un e-mail d'annulation OpenTable ou TheFork (ne touche que les réservations venues de ces plateformes).
4. L'ancienne synchronisation Google Agenda (ne touche que ses propres lignes ; il n'y en a aucune).

Pas de tâche planifiée, pas de dédoublonnage ni de rappel qui annule : le dédoublonnage marque « doublon », jamais « annulée ».

### Cause confirmée dans vos données

Une grande partie des annulations vient du dashboard, après une relance restée sans réponse, et **le client n'est jamais prévenu** :

- 543 réservations sont annulées au total, dont 133 à venir.
- 112 portent un commentaire d'équipe du type « msg envoyé / relance 10/12 / annuler si pas de réponse », « ne m'a jamais rep », « RIB envoyé attente de paiement ».
- Pour le 31 décembre : 97 annulées, dont 58 avec ce type de commentaire. 77 autres réservations relancées de la même façon sont toujours actives.
- Le bouton « Annuler » du dashboard agit en un seul clic, sans confirmation, juste à côté de « Présent » et « Absent », et n'envoie ni e-mail ni SMS au client. Le client garde donc sa confirmation et se présente.

### Ce que je ne peux pas confirmer

Le système ne garde aucune trace de qui annule, ni quand. Pour les annulations sans commentaire, il est impossible de dire après coup si elles viennent d'un clic de l'équipe (volontaire ou par erreur) ou du lien du client. Les journaux techniques ne remontent qu'à quelques minutes. Si vous avez le nom d'un client concerné, je pourrai regarder sa fiche précisément.

Indice supplémentaire : six réservations annulées avaient déjà reçu le mail de remerciement d'après visite, donc elles ont été annulées après la venue du client, ce qui ne peut venir que du dashboard.

## Corrections proposées

### 1. Garder la trace de chaque annulation
- Chaque changement de statut est enregistré : qui (membre de l'équipe, client via son lien, import OpenTable/TheFork), quand, ancien et nouveau statut.
- Sur la réservation, le dashboard affiche par exemple « Annulée par Sarah le 24/12 à 18h12 » ou « Annulée par le client via son lien le 23/12 à 10h05 ».
- Si un client conteste, la réponse est immédiate.

### 2. Sécuriser le bouton « Annuler » du dashboard
- Une fenêtre de confirmation rappelle le nom, la date, l'heure et le nombre de personnes avant d'annuler.
- Case « Prévenir le client par e-mail et SMS », cochée par défaut : le client reçoit le message d'annulation existant et ne se déplace plus pour rien.
- « Rétablir » reste possible en un clic et est lui aussi tracé.

### 3. Prévenir le restaurant à chaque annulation faite par un client
- Aujourd'hui la copie au restaurant ne part que si le client a une adresse e-mail. Elle partira dans tous les cas.

### 4. Couper l'ancienne synchronisation Google Agenda
- Elle est encore appelée à l'ouverture du dashboard alors qu'elle a été retirée à votre demande. Je supprime cet appel pour éliminer tout risque.

### 5. Liste des réservations annulées à venir
- Fichier des 133 réservations annulées à venir (nom, téléphone, date, heure, personnes, commentaire), pour rappeler les clients ou rétablir celles qui n'auraient pas dû l'être. Je ne rétablis rien automatiquement : beaucoup sont des annulations voulues par l'équipe.

## Inchangé
- `/book/:slug`, le tracking, les règles du samedi, les couleurs, les SMS et e-mails de confirmation.
- Le lien d'annulation du client garde son étape « Confirmer l'annulation ».
- « Présent » / « Absent » restent en un clic.

## Détails techniques
- Table `reservation_status_events` (reservation_id, old_status, new_status, actor_id, origin, created_at), GRANT + RLS : lecture réservée à l'équipe (`is_staff`), aucune écriture cliente.
- Trigger `AFTER UPDATE OF status` sur `reservations` (SECURITY DEFINER) : `actor_id = auth.uid()`, `origin = 'dashboard'` si un utilisateur est connecté, sinon `'automatique'`.
- `manage-reservation`, `ingest-opentable-email`, `sync-yahoo-opentable`, `manual-opentable-import` précisent ensuite l'origine (`lien client`, `OpenTable`, `TheFork`) sur l'événement créé.
- `ReservationsSection.tsx` : `AlertDialog` de confirmation ; envoi via `send-reservation-confirmation` et `send-reservation-sms` avec `type: 'cancellation'` ; affichage du dernier événement d'annulation (nom lu dans `profiles`).
- `CancelReservationPage.tsx` / `send-reservation-confirmation` : copie au restaurant même sans e-mail client.
- Retrait de `useGoogleCalendarAutoSync()` dans `useRealtimeDashboard.ts`.
- Test : une annulation crée bien un événement avec la bonne origine ; l'annulation du dashboard n'est exécutée qu'après confirmation.
- Export CSV dans les Fichiers (`;`, BOM).

## À décider en validant
- Case « Prévenir le client » cochée par défaut : si vous préférez qu'elle soit décochée, dites-le avant validation.
