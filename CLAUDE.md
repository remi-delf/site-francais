# Site « Mes textes en français »

- Dépôt : remi-delf/site-francais, branche `main` (GitHub Pages)
- Lien, à ne jamais changer : https://remi-delf.github.io/site-francais/
- Projet séparé du site DELF et de Nova : ne toucher à rien d'autre que ce dossier.
- Échange privé entre deux personnes, mais le site et le dépôt sont **publics** : n'y mettre aucune information personnelle.
- Rester simple et rapide. L'utilisateur est débutant : répondre en français, sans jargon.
- Demander avant d'installer ou d'acheter quoi que ce soit.

## Navigation

Accueil (deux carrés) → parcours (`#francais`, `#anglais`) → trois rubriques : « Textes / Texts » (`#textes`, `#textes-anglais`), « Phrases utiles / Useful phrases » (`#phrases`, `#phrases-anglais`), « Prononciation / Pronunciation » (`#prononciation`, `#prononciation-anglais`) → page de lecture. Côté anglais seulement, une quatrième rubrique « Exercices / Exercises » (`#exercices`) : deux rectangles, « Règles » (`#regles`, puis une page par thème) et « Exercices » (`#entrainement`). Sous les deux carrés, un lien ouvre « Côte à côte / Side by side » (`#cote-a-cote`) : français à gauche, anglais à droite. Règle de l'utilisateur : uniquement les textes et les phrases qu'il ajoute (`textes.js` et `phrases.js`), jamais les phrases de la rubrique Prononciation (`prononciation.js`). Elle se remplit toute seule. Le lien « ← » remonte toujours d'une seule étape.

## Fichiers

- `index.html` : la page. Rien à y changer pour ajouter un texte.
  Deux écoutes séparées, à garder : « 1. Écouter tout le texte » et « 2. Écouter phrase par phrase » (Avant / Écouter / Après, boucle), puis « 3. Afficher le texte ».
- `textes.js` : tous les textes, le plus récent en haut. Les deux parcours et les numéros en sont tirés automatiquement (le plus ancien est le n° 1).
- `phrases.js` : rubrique « Phrases utiles / Useful phrases », présente dans chaque parcours (`#phrases`, `#phrases-anglais`). Un bloc par thème, le plus récent en haut, même format et même fonctionnement que les textes. Seuls les libellés changent : « Écouter toutes les phrases », « Afficher les phrases », « Cacher les phrases ».
- `prononciation.js` : rubrique « Prononciation / Pronunciation ». Toutes les règles de prononciation vont ici (`PRONONCIATION`), pas dans `phrases.js`. Même format et même fonctionnement que les phrases utiles, avec en plus une explication facultative, `pourquoi` (titre, fr, en, exemples), qui s'ouvre avec le bouton « 4. Pourquoi ? / Why? » (exemple : `prononciation-s`). `parcours: "francais"` (ou `"anglais"`) limite une règle à un seul parcours : le bouton « Voir la version… » disparaît. `en: "phrase"` (sans temps) = traduction écrite, sans audio anglais. `mot` et `legende` : mots soulignés en couleur 1 (toujours « muet »), 2 ou 3, avec leur légende (exemple : `prononciation-ent`). `lettres` : seulement une lettre dans un mot ; `parties` : titres des parties dans la liste (exemple : `prononciation-finales`, deux audios réunis en un seul MP3). Une rubrique vide affiche « Bientôt / Coming soon ». Dans `lettres`, un 4e nombre facultatif donne la position des lettres dans le mot, à partir de 0, quand elles y sont deux fois : `["été", "é", 2, 0]` colore le premier « é » (sans ce nombre, c'est le dernier).
- `exercices.js` : rubrique « Exercices ». Sans audio, explications en français, jamais dans « Côte à côte ». `REGLES` : thèmes numérotés dans l'ordre (le nouveau à la fin), règles puis `qcm` (`*` = bonne réponse). `EXERCICES` : séries à réponse cachée ou `qcm`, à ajouter en bas. Les réponses sont gardées sur l'appareil (localStorage), rangées par série, partie et texte de la question : changer un de ces textes efface seulement les réponses liées. Un bouton « Recommencer » par série, avec confirmation dans la page. Les pages se créent toutes seules, rien à changer dans `index.html`.
- `audio/<id>-fr.mp3` et `audio/<id>-en.mp3` : un fichier par langue et par texte ou thème.

`<id>` : court, en minuscules, sans accent ni espace (ex. `jardin`), unique, et ne finit pas par `-anglais`. Unique aussi entre textes, thèmes et règles de prononciation. Interdits : `accueil`, `francais`, `anglais`, `textes`, `phrases`, `prononciation`, `lecture`, `texte`, `cote-a-cote`, `exercices`, `regles`, `entrainement`, `temps`, `prepositions`. Ne jamais changer l'id d'un texte en ligne : il fait partie de son lien (`#jardin`, `#jardin-anglais`).

Dans les deux parcours, tous les boutons, consignes et titres sont en français, avec l'anglais juste en dessous, plus petit. Les titres des textes suivent automatiquement (`titreFr`, `titreEn`).

## Quand l'utilisateur dit « ajoute ce texte »

Il fournit le titre, les textes FR et EN et les audios FR et EN, parfois plusieurs textes à la fois.

1. Convertir les audios en MP3 :
   `ffmpeg -i SOURCE -map 0:a:0 -map_metadata -1 -ac 1 -ar 24000 -b:a 64k audio/<id>-fr.mp3`
2. Les découper phrase par phrase : on garde un seul MP3 par langue et on note le début et la fin de chaque phrase, en secondes, dans `textes.js`. Repérer les silences dans le MP3 final :
   `ffmpeg -hide_banner -i audio/<id>-fr.mp3 -af silencedetect=n=-35dB:d=0.25 -f null -`
   Début environ 0,1 s avant la voix, fin environ 0,1 s après. Attention aux pauses à l'intérieur d'une phrase.
3. Ajouter le texte en haut de `TEXTES` dans `textes.js`, même format que les autres : une phrase FR avec sa phrase EN. Il apparaît ainsi dans les deux parcours.
4. Petite vérification dans un navigateur :
   - les deux listes, le nouveau texte et un ancien s'affichent et se lisent, sans erreur ;
   - les deux écoutes marchent, et le compteur « Phrase 1 sur … » donne le bon nombre ;
   - chaque audio va avec son texte et sa langue (bon fichier, nombre et durée des phrases cohérents) ;
   - les temps se suivent et ne dépassent pas la durée de l'audio.
5. Poser une question seulement s'il y a un problème (fichier manquant, audio qui ne correspond pas, nombre de phrases différent…).
6. Mettre à jour l'aperçu privé (artifact claude.ai « Aperçu – Mes textes en français » : la page en un seul fichier, textes et audios inclus) et lui donner le lien. Ne pas envoyer l'aperçu en fichier HTML : les boutons n'y marchent pas chez lui. Ne pas écrire le lien privé dans ce dépôt public.
   Résumer en quelques lignes, puis attendre son « OK ».
7. Après son « OK » seulement : mettre en ligne (pousser sur `main`), puis vérifier sur le vrai lien que le nouveau texte et ses audios répondent.

Pour un nouveau thème de phrases utiles : mêmes étapes, mais dans `THEMES` (`phrases.js`). Pour une règle de prononciation : dans `PRONONCIATION` (`prononciation.js`).

Ne pas mettre les fichiers sources (audios d'origine, documents) dans le dépôt.
