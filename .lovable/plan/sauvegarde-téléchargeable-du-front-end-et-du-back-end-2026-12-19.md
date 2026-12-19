# Sauvegarde téléchargeable du front-end et du back-end

## Objectif
Fournir un fichier ZIP à télécharger sur l’ordinateur, contenant tout le code nécessaire pour restaurer le site et son back-end, sans modifier le site en ligne.

## Contenu de l’archive
- Le front-end : pages, composants, styles, images publiques, configuration et scripts du projet.
- Le back-end : fonctions serveur et fichiers de structure de la base présents dans le projet.
- Les fichiers de dépendances et de configuration nécessaires pour réinstaller le projet.
- Un court guide de restauration expliquant comment réinstaller le code et où renseigner les clés privées.

## Éléments exclus
- Le dossier Git, les dépendances installées, les caches et les fichiers de build.
- Le fichier d’environnement et tous les secrets ou mots de passe.
- Les données réelles de la base : le code et sa structure sont inclus, mais pas les réservations, clients ou statistiques enregistrés.

## Sauvegarde des réservations
Pour conserver aussi les données, exporter la base séparément depuis **Plus → Base de données → Gérer → Réglages → Exporter les données**, puis conserver cet export avec le ZIP sur l’ordinateur.

## Vérification et remise
1. Préparer l’archive dans un dossier temporaire propre.
2. Vérifier la liste complète des fichiers et l’absence de secrets, de `.git` et de dépendances installées.
3. Tester l’intégrité du ZIP.
4. Déposer le ZIP dans les fichiers téléchargeables et le joindre dans la réponse.
