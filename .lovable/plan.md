# Recherche dans les onglets de réservations

## Ce que verra l'équipe
Une barre de recherche discrète apparaît juste au-dessus de la liste, dans l'onglet Réservations. Elle cherche **uniquement dans l'onglet ouvert** :
- **Aujourd'hui** : seulement les réservations du jour.
- **Prochains 7 jours** : seulement les 7 prochains jours.
- **Tout à venir** : seulement les réservations au-delà de 7 jours.
- **Réservations passées / futures** : si un jour est choisi dans le calendrier, la recherche porte sur ce jour uniquement. Sans jour choisi, elle cherche sur toutes les dates (passées et futures), pour retrouver un client sans connaître sa date.
- **Doublons** (admin) : seulement dans les doublons masqués.

On peut chercher par **nom**, **numéro de téléphone** (quel que soit le format tapé : espaces, +33, 06…), **e-mail** ou **commentaire**. Les résultats se filtrent pendant la frappe, sans majuscules ni accents à respecter. Une croix vide la recherche. Changer d'onglet ou de jour vide la recherche. Si rien ne correspond : « Aucune réservation ne correspond à votre recherche ».

Les compteurs en haut (réservations, couverts) restent ceux de l'onglet ou du jour, sans être changés par la recherche.

## Ce qui ne change pas
Statuts Présent/Absent, commentaires, fiche client, doublons, restauration, téléphones toujours visibles, calculs et pagination existante (la pagination s'applique aux résultats filtrés).

## Détails techniques
- Fichier unique : `src/components/Reservations/ReservationsSection.tsx`.
- État `searchQuery`; normalisation texte (minuscules, sans accents via `normalize('NFD')`), téléphone comparé sur les chiffres (9 derniers chiffres si la saisie en contient ≥ 9, sinon sous-chaîne de chiffres).
- Filtre appliqué après `getFilteredReservations()`; pour « past » sans jour, source = toutes les réservations hors doublons, triées par date.
- Reset de `searchQuery` dans l'effet existant sur `selectedFilter` et au changement de `selectedPastDate`; retour page 1 à chaque frappe.
- Composant `Input` shadcn avec icône loupe, style noir/or.
- Petit test vitest de la fonction de correspondance (nom avec accents, téléphone en formats différents).
