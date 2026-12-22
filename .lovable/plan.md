# Fluidifier les arrivées des groupes le samedi

## Objectif

Orienter les groupes vers des heures plus tôt et moins chargées, sans limiter le nombre de groupes par créneau et sans perdre de clients.

## Règles retenues

- Uniquement le samedi, pour les groupes de **6 personnes et plus**.
- **22h30 reste autorisé** pour la restauration. Les heures 23h, 23h30 et minuit sont retirées de la liste pour ces groupes.
- Les créneaux Club restent ouverts, conformément à votre choix.
- Aucune limite de groupes ou de personnes par demi-heure, aucun palier supplémentaire.
- Une heure chargée reste réservable : le conseil ne bloque jamais.
- Les tables de 1 à 5 personnes et les autres jours ne sont pas concernés.

## Parcours proposé au client

1. Demander la date, puis le nombre de personnes, avant le choix de l'heure.
2. Pour un groupe le samedi, mettre en avant jusqu'à deux heures avec la mention **« Conseillé »**, parmi les heures de restauration autorisées et encore à venir.
3. Choisir ces suggestions selon les réservations déjà enregistrées : privilégier les heures plus calmes, puis les heures plus tôt à charge comparable. Prendre en compte les demi-heures voisines pour éviter de simplement déplacer le bouchon.
4. Accompagner les suggestions d'une phrase sobre : **« Pour une arrivée plus sereine, privilégiez ces horaires. »** Ne pas promettre une table prête sans attente.
5. Si le client choisit une heure plus chargée, proposer une alternative en un geste : **« Pour un accueil plus fluide, nous vous conseillons plutôt 20h30. »** L'heure citée sera calculée, jamais affichée systématiquement. Le client peut conserver son choix.
6. Garder toutes les autres heures autorisées accessibles, sans présélection forcée.

### Une touche de couleur élégante

- Afficher « Conseillé » dans un petit badge vert sauge, avec un fond légèrement teinté et un texte suffisamment contrasté.
- Éviter le vert vif, les gros boutons verts et les effets clignotants : la couleur sert de repère, pas de promotion.
- Garder le noir et le doré comme identité principale ; le doré indique toujours l'heure sélectionnée, le vert indique seulement une recommandation.
- Conserver le mot « Conseillé » pour que la couleur ne soit jamais le seul moyen de comprendre.
- Vérifier la lisibilité sur téléphone et sur le fond réel du formulaire.

Le conseil s'adapte automatiquement aux réservations réelles. Il repose sur un calcul explicable, sans intelligence artificielle générative ni décision arbitraire.

## Application et exceptions

- Appliquer l'interdiction tardive aux créations en ligne et aux modifications client de date, d'heure ou de taille de groupe.
- Conserver les réservations déjà enregistrées. Une modification de coordonnées ou de commentaire seule ne sera pas bloquée pour une ancienne réservation tardive.
- L'équipe conserve la possibilité d'ajouter ou modifier manuellement une réservation dans le dashboard.
- Compter les réservations actives du site, d'OpenTable, de TheFork et de l'équipe dans le conseil, en évitant les doublons. Ne pas modifier les règles de réservation des plateformes externes.
- Ne pas changer le suivi publicitaire, les liens de réservation, les allergies ni la fermeture du 31 décembre 2026.

## Détails techniques

### Vérification initiale

Relire le parcours public et le lien de modification, les règles d'horaires et la représentation des services après minuit. Confirmer comment identifier les réservations annulées et les doublons avant de définir le calcul. Vérifier la frontière restauration/Club pour que les heures Club restent bien ouvertes.

### Calcul et contrôle

- Centraliser les règles : samedi, seuil de 6 convives, limite restauration à 22:30 incluse, exception Club.
- Définir un score de charge à partir du nombre de convives et des groupes enregistrés sur chaque demi-heure et ses voisines. Ce score sert uniquement à classer les conseils, jamais à refuser une réservation.
- Fournir au formulaire un résultat agrégé contenant uniquement les horaires conseillés, sans noms, téléphones ni détails des réservations.
- Actualiser les recommandations lorsque la date ou le nombre de convives change, et à l'ouverture du choix d'heure. Si le conseil ne peut pas être chargé, laisser réserver aux horaires autorisés sans afficher de recommandation inventée.
- Contrôler l'interdiction tardive côté serveur lors de la création et de la modification client ; ne pas l'appliquer aux interventions manuelles de l'équipe.
- Adapter l'ordre des étapes et l'affichage des suggestions sans modifier le tracking.
- Aucun changement de schéma ni tâche planifiée n'est prévu.

### Tests et vérification

- Samedi : 6 personnes concernées, 5 personnes non concernées.
- 22h30 autorisé ; 23h, 23h30 et minuit interdits en restauration ; Club autorisé.
- Autres jours inchangés.
- Un créneau très chargé reste réservable s'il respecte l'heure limite.
- Les recommandations évoluent avec les réservations ; annulations et doublons ne gonflent pas la charge.
- Les modifications de coordonnées seules restent possibles sur une réservation existante tardive.
- Vérifier le parcours sur ordinateur et téléphone, ainsi que les contrôles serveur et les ajouts manuels de l'équipe.

## Limite du dispositif

Le système répartit mieux les heures choisies ; il ne peut pas empêcher les retards. La capacité annoncée de 100 places assises ne devient pas un plafond automatique : vous avez rejeté les limites supplémentaires par créneau.
