# Allergies dans la réservation, avec accord du client et effacement automatique

## Ce que le client verra

À l'étape « Vos coordonnées » du parcours de réservation :

- une nouvelle zone « Allergies (optionnel) », séparée des « Notes particulières » ;
- dès qu'il écrit dans cette zone, une case à cocher apparaît, non cochée d'avance : « J'accepte que le Prince Palace utilise mes informations d'allergie pour préparer mon repas » ;
- sans cette case cochée, il ne peut pas continuer ; s'il n'indique aucune allergie, la case n'apparaît pas et rien ne change pour lui ;
- l'exemple de la zone « Notes particulières » ne mentionne plus les allergies (« Préférences, occasion spéciale… ») ;
- le récapitulatif avant validation affiche ses allergies.

Les 5 étapes, le déclenchement de la conversion, le suivi des publicités et l'ordre des balises ne changent pas.

## Ce que l'équipe verra dans le dashboard

- Dans la liste des réservations, une ligne « Allergies : … » bien visible (couleur d'alerte) sous le nom du client, pour que la personne qui lit les réservations prévienne la cuisine.
- Les allergies ne sont pas mises dans les mails ni dans les SMS de confirmation : une copie de chaque mail part sur la boîte Gmail du restaurant et y resterait après l'effacement.

## Effacement automatique

- Chaque jour à midi, une tâche automatique efface les allergies et l'accord de toutes les réservations dont la date est la veille ou avant.
- Elle tourne côté serveur : pas besoin d'e-mail client, de mail de remerciement ni d'ouverture du dashboard, et elle s'applique aussi aux réservations annulées.
- Elle ne touche à rien d'autre : nom, téléphone, notes, statut et suivi des publicités restent tels quels.
- Heure exacte : 12h en hiver, 13h en été. La tâche suit l'heure universelle et ne passe pas à l'heure d'été toute seule.
- C'est la seule tâche automatique de la base ; la règle « pas de tâche automatique » reste valable pour tout le reste (c'est enregistré).

## Anciennes réservations

Les réservations existantes n'ont pas de zone Allergies : le client écrivait tout dans les notes. J'ai trouvé 29 réservations dont la note parle d'allergie ou d'intolérance, dont 13 déjà passées.

- Ces notes mélangent souvent l'allergie avec d'autres informations (occasion, placement), donc je ne les efface pas à l'aveugle.
- Je vous montre la liste des 13 notes passées ; vous me dites lesquelles effacer, et je retire uniquement la partie allergie.
- Les 16 à venir restent en place jusqu'au repas, puis je vous les montre de la même façon.

## Mention légale

Sur la page « Mentions légales » de ce site, dans « Données personnelles », j'ajoute un paragraphe : les informations d'allergie sont facultatives, recueillies avec l'accord du client, utilisées seulement pour préparer son repas, lues par l'équipe du restaurant, et effacées automatiquement le lendemain du repas ; le client peut retirer son accord en écrivant au restaurant.

## Ce que je ne change pas

- La page où le client modifie sa réservation et la fenêtre « Ajouter une réservation » du dashboard gardent leur zone de notes actuelle, sans zone Allergies.
- Les imports (Yahoo, OpenTable, TheFork, Google Agenda) et la détection des doublons.

## Vérification

- Test automatique de la règle : allergie sans accord refusée, allergie avec accord acceptée, pas d'allergie acceptée sans case.
- Essai du parcours à l'écran, ordinateur et mobile, sans créer de vraie réservation.
- Essai de l'effacement sur une réservation de test datée d'hier, puis suppression de cette réservation de test.

## Détails techniques

- Migration : `reservations.allergies text null`, `reservations.allergy_consent_at timestamptz null` ; fonction `public.purge_past_allergies()` (`security definer`, `search_path = public`, exécution retirée à `public`/`anon`/`authenticated`) qui fait `update reservations set allergies = null, allergy_consent_at = null where reservation_date < (now() at time zone 'Europe/Paris')::date and (allergies is not null or allergy_consent_at is not null)`.
- Activation de `pg_cron` (absent aujourd'hui, `pg_net` non requis) et `cron.schedule('purge-past-allergies', '0 11 * * *', 'select public.purge_past_allergies()')`, tâche 100 % SQL.
- `src/lib/allergyConsent.ts` : règle partagée (texte non vide ⇒ accord requis), testée dans `tests/allergyConsent.test.ts`.
- `ContactStep.tsx`, `SummaryStep.tsx`, `BookingForm.tsx` : champs `allergies` et `allergyConsent` dans `BookingData`, blocage du bouton « Suivant », envoi à `create-reservation` ; rien d'ajouté aux appels mail/SMS ni au tracking.
- `create-reservation` : nettoie et limite `allergies` (500 caractères), renvoie 400 si allergie sans accord, enregistre `allergy_consent_at = now()` ; redéploiement.
- `useRealtimeReservations.ts` et `ReservationsSection.tsx` : lecture et affichage de `allergies`.
- `MentionsLegales.tsx` : paragraphe ajouté (la date `lastmod` de la page se met à jour seule).
