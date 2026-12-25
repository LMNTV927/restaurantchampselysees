# Annulations : e-mail uniquement

## Changement demandé
Notifier les annulations uniquement par e-mail, jamais par SMS, depuis le dashboard comme depuis le lien client.

## Changements prévus
1. Retirer l’envoi de SMS de la notification commune aux deux parcours d’annulation.
2. Afficher « Prévenir le client par e-mail » dans la fenêtre de confirmation, en conservant la case cochée par défaut.
3. Préciser que sans adresse e-mail client, seule la copie au restaurant est envoyée. Adapter les messages de résultat pour ne pas annoncer un e-mail client inexistant.
4. Empêcher également le service SMS d’envoyer un message de type annulation, pour couvrir les appels provenant d’une ancienne version du site.
5. Conserver les SMS de confirmation et de modification, la copie e-mail au restaurant, la confirmation avant annulation et l’historique des statuts.

## Vérifications
- Mettre à jour les tests : un seul appel e-mail, aucun SMS, copie restaurant tentée même sans adresse client et échec e-mail correctement signalé.
- Vérifier que le service SMS n’appelle pas Twilio pour une annulation, sans modifier les autres types de messages.
- Vérifier les deux parcours avec des envois simulés, sans contacter de clients réels.

## Détails techniques
Le double envoi actuel est centralisé dans `src/lib/cancellationNotifications.ts`, utilisé par `ReservationsSection` et `CancelReservationPage`. Le service `send-reservation-sms` accepte encore le type `cancellation` : ajouter une sortie sans envoi pour ce type et déployer cette protection.
Aucun changement de données, de statut ou de règles de réservation n’est nécessaire.
