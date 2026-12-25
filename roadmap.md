# Pré-rendu et indexation

- [x] Convertir le routeur et le démarrage à un pré-rendu SSG compatible React 18 / Vite 5.
- [x] Pré-rendre les 33 pages publiques avec contenu, H1, images, liens et métadonnées propres.
- [x] Optimiser les titres (60 caractères maximum) et descriptions (140–155), sans doublons.
- [x] Générer le sitemap au build depuis les routes, avec lastmod Git page par page lorsqu’il est disponible.
- [x] Ajouter une page 404 dédiée noindex et pré-rendue.
- [x] Vérifier les JSON-LD, les liens internes et l’absence de modification des réservations ou du tracking.
- [x] Exécuter les 16 tests, contrôler les 33 HTML et valider les pages, la navigation, la réservation et la 404 dans le navigateur.
- [ ] Confirmer après publication le code de statut HTTP des URL inexistantes, qui dépend de l’hébergement statique.

# Pied de page et pages légales
- [x] Réorganiser Menu, Nos sites et Pages légales.
- [x] Créer les politiques de confidentialité et de cookies et relier les mentions légales.
- [x] Vérifier navigation ordinateur/téléphone, métadonnées, sitemap et pré-rendu.

# Blocage du 31 décembre 2026
- [x] Bloquer les nouvelles réservations en ligne et les déplacements clients vers le 31 décembre, sans changer le dashboard ni les autres dates.
- [x] Vérifier le calendrier public, les refus serveur et les tests ciblés.

# Revue des pages légales
- [x] Documenter rappels, demande d'avis, plateformes externes, prestataires et droits.
- [x] Relever et documenter les cookies et stockages réellement utilisés.
- [ ] Ajouter la médiation de la consommation après réception de ses coordonnées.
- [x] Préciser la conservation des e-mails de contact et candidatures : 1 an.
- [x] Simplifier le titre en « Mentions légales » et harmoniser les métadonnées.
- [x] Préciser la suppression manuelle régulière par l’équipe des réservations après 3 ans, sans ajouter d’automatisation.
- [x] Vérifier le rendu des trois pages et le contrôle de build.

# Arrivées des groupes le samedi
- [x] Conseils agrégés selon les réservations, sans quotas et sans données client publiques.
- [x] Date, convives puis heure ; badges vert sauge et alternative facultative.
- [x] Dès 6 personnes : restauration jusqu'à 22h30 inclus, Club ouvert, contrôle des modifications client ; dashboard inchangé.
- [x] Tests, vérifications ordinateur/téléphone et serveur (modification client avec réservation simulée, sans envoi).

# Blocage du 24 décembre 2026
- [x] Fermer le calendrier, les créations en ligne et les déplacements clients vers le 24 décembre ; préserver les réservations existantes et les ajouts manuels.
- [x] Vérifier les dates voisines, les tests et le refus serveur.

# Nouveaux horaires du samedi
- [x] Dernier créneau 22h dès 10 personnes ; 22h30 de 6 à 9, Club et autres jours inchangés.
- [x] « Recommandé » de 17h à 20h, message exact et couleurs vert/jaune/orange dès 6 personnes ; orange à 22h confirmé.
- [x] Vérifier créations, modifications et affichage ordinateur/téléphone (modification simulée, sans envoi).

# Alternative facultative du samedi
- [x] Proposer seulement 21h30 pour 22h et 22h pour 22h30, uniquement dès 6 personnes le samedi ; aucun conseil à 21h30.
- [x] Vérifier que le choix reste conservé sans clic, avec couleurs et limites inchangées, en création et modification (ordinateur/téléphone, modification simulée sans envoi).

# Assistant du dashboard avec Claude Sonnet 5.5
- [x] Vérifier la disponibilité de Claude Sonnet 5.5 et préparer l'appel.
- [x] Recherches en lecture seule (réservations, canaux, clients) avec calculs testés.
- [x] Assistant qui choisit ses recherches puis répond ; écran avec indication de recherche et nouvelles suggestions (écran non vérifié en session connectée).
- [x] Comparer ses réponses aux chiffres réels de la base (samedi 19 décembre : 134 personnes Présent, identique à la base).

# Assistant : conversation complète avec historique
- [x] Enregistrer les discussions (privées à chaque membre de l'équipe).
- [x] Manière de répondre complète et conversationnelle, historique relu côté serveur.
- [x] Écran : liste des discussions, renommer, supprimer, arrêter, copier, régénérer, tableaux.
- [x] Vérifier : réponses réelles, enregistrement, confidentialité entre comptes, écran ordinateur/téléphone.

# Réservations enregistrées à la mauvaise date
- [x] Enregistrer le jour cliqué, sans conversion de fuseau (réservation, modification, dashboard).
- [x] Refus serveur des dates passées ; année correcte des e-mails OpenTable sans année.
- [x] Corriger les quatre réservations OpenTable de janvier ; liste des réservations à contrôler.
- [x] Vérifier dans le navigateur avec des appareils réglés sur d'autres fuseaux.

# Sécurité des annulations
- [x] Historique fiable et origine des changements de statut, confidentialité vérifiée sur une réservation fictive.
- [x] Confirmation dashboard et notifications cochées par défaut, vérifiées ordinateur/téléphone sans envoi réel.
- [x] Copie restaurant même sans e-mail client ; retrait de l'appel Google Agenda.
- [x] Export de 137 annulations à venir, tests et vérification à l'écran ; aucune réservation réelle rétablie.

# Annulations par e-mail uniquement
- [x] Supprimer le SMS des deux parcours et bloquer les appels d’anciennes versions.
- [x] Adapter la case et les messages, sans e-mail client annoncé lorsqu’il n’y en a pas.
- [x] Vérifier les 11 tests, le dashboard et le lien client avec/sans e-mail (envois simulés) ; déployer la protection SMS.
