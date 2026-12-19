# Activation de la sauvegarde automatique du code sur GitHub

## Objectif
Créer une copie privée et automatiquement synchronisée du code du site sur GitHub, sans modifier le site, les réservations ni le tracking.

## Mise en place
1. Dans les réglages du workspace, ouvrir **Git → GitHub → Add connection**, puis installer et autoriser l’application Lovable sur le compte ou l’organisation GitHub choisi. Cette autorisation doit être faite par le propriétaire du compte GitHub.
2. Revenir au projet et ouvrir **Plus → Développeur → Git → GitHub**, puis cliquer sur **Connect** à côté de la connexion ajoutée.
3. Laisser Lovable créer un **nouveau dépôt privé**. Un dépôt GitHub existant ne peut pas être rattaché à cette synchronisation.
4. Vérifier que le dépôt contient bien le front-end, les fonctions du back-end et les fichiers de structure de la base.
5. Faire une modification mineure dans Lovable et confirmer qu’un nouveau commit apparaît automatiquement sur GitHub.

## Limites à connaître
- GitHub sauvegarde le **code**, pas les réservations, les clients ni les autres données enregistrées dans la base.
- Les secrets et clés privées restent hors du dépôt.
- La synchronisation est bidirectionnelle : les commits poussés sur la branche synchronisée peuvent aussi modifier le projet Lovable. Il faut donc limiter l’accès au dépôt et protéger le compte GitHub avec la double authentification.
- Pour une sauvegarde complète en cas de panne ou de piratage, conserver aussi des exports réguliers de la base via **Plus → Base de données → Gérer → Réglages → Exporter les données**.

## Vérification finale
- Le dépôt GitHub est privé et accessible au gérant.
- Le code actuel y est présent.
- Une modification ultérieure dans Lovable apparaît bien sur GitHub sans action manuelle.
