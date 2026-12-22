# Assistant du dashboard : une vraie conversation, avec historique

## Constat (vérifié dans le projet)

- Aujourd'hui, la discussion n'est enregistrée nulle part : elle disparaît dès que vous quittez l'onglet ou rechargez la page. Le seul bouton disponible est « Effacer ».
- L'assistant a pour consigne d'être très bref : pas d'introduction, 5 points maximum, une ou deux pistes au plus. C'est ce qui donne des réponses sèches.
- Le modèle (Claude Sonnet 5.5) et les recherches exactes dans vos réservations sont déjà en place et ne sont pas en cause.

## Ce que vous verrez

### 1. Un historique de discussions
- Une colonne à gauche avec toutes vos discussions, rangées par « Aujourd'hui », « 7 derniers jours », « Plus ancien ».
- Un bouton « Nouvelle discussion ».
- Chaque discussion prend automatiquement comme titre votre première question ; vous pouvez la renommer ou la supprimer.
- Vous rouvrez une ancienne discussion et vous la poursuivez : l'assistant se souvient de tout ce qui a été dit dedans.
- Sur téléphone, la liste s'ouvre par un bouton en haut de l'écran pour laisser toute la place à la discussion.
- Chaque personne de l'équipe voit uniquement ses propres discussions.

### 2. Une manière de répondre complète
- Réponses développées et naturelles, comme dans une conversation : la réponse d'abord, puis l'explication, le détail des chiffres, ce que cela signifie pour vous et des recommandations concrètes.
- Titres, listes et tableaux quand ils aident à lire ; plus de limite à 5 points.
- L'assistant tient compte de la suite de l'échange (« et le vendredi ? », « détaille par canal »), pose une question quand la demande est ambiguë et propose la suite logique à explorer.
- Il peut aussi répondre à des questions plus larges (idées pour remplir un mardi, rédaction d'un message, conseils de conversion) en s'appuyant sur vos chiffres.
- Si vous voulez une réponse courte, il suffit de le lui demander.

### 3. Le confort d'une vraie messagerie
- Bouton « Arrêter » pendant qu'il écrit.
- Bouton « Copier » sous chaque réponse et « Régénérer » sous la dernière.
- Zone de saisie qui s'agrandit avec votre texte ; Entrée pour envoyer, Maj+Entrée pour aller à la ligne.
- Tableaux correctement affichés et lisibles sur téléphone.
- Suggestions de questions sur l'écran d'une nouvelle discussion.

## Ce qui ne change pas

- Claude Sonnet 5.5, via l'IA intégrée à Lovable.
- Aucun chiffre inventé : tout chiffre vient d'une recherche dans vos réservations, doublons exclus, dates en heure de Paris, pourcentages arrondis à l'entier.
- « Présent » / « Absent » en français.
- Lecture seule : l'assistant ne crée ni ne modifie aucune réservation. Les allergies ne lui sont jamais transmises.
- Réservé à l'équipe connectée.
- `/book/:slug`, le tracking et les règles du samedi ne sont pas touchés.

## À savoir

- Des réponses plus longues consomment davantage d'usage Lovable par question que les réponses brèves actuelles.
- Les discussions enregistrées peuvent contenir des noms et téléphones de clients cités dans les réponses ; elles restent privées à leur auteur et supprimables à tout moment.

## Détails techniques

- Deux nouvelles tables dans Lovable Cloud :
  - `assistant_conversations` (id, user_id, title, created_at, updated_at)
  - `assistant_messages` (id, conversation_id, role, content, created_at), suppression en cascade.
  - Accès limité au propriétaire (`user_id = auth.uid()`) ayant le rôle admin ou serveur via `has_role` ; droits accordés à `authenticated` uniquement.
- Fonction `ai-assistant` :
  - reçoit `conversation_id` (ou en crée une) et le nouveau message ; relit l'historique côté serveur plutôt que de le recevoir du navigateur ;
  - enregistre la question avant l'appel et la réponse complète à la fin du flux, même si l'onglet est fermé entre-temps ;
  - envoie au modèle les 40 derniers messages de la discussion ;
  - renvoie l'identifiant de la discussion dans le flux ; titre = première question raccourcie ;
  - consignes de style réécrites (complet, conversationnel, structuré), règles sur les chiffres inchangées ; outils et module `assistantStats.ts` inchangés.
- Écran (`src/components/Assistant/`) : découpage en liste des discussions, fil de messages et zone de saisie ; chargement par React Query ; `remark-gfm` pour les tableaux ; « Arrêter » interrompt uniquement la lecture du flux à la demande de l'utilisateur.
- Vérification : parcours complet en navigateur sur ordinateur et téléphone (créer, poursuivre, rouvrir après rechargement, renommer, supprimer) et contrôle qu'un compte ne lit pas les discussions d'un autre.

## Idées facultatives

- Discussions partagées entre tous les membres de l'équipe plutôt que privées.
- Recherche dans l'historique des discussions.
- Export d'une réponse en PDF.
- Épingler les discussions importantes.
