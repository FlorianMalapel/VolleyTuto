# Le 6-2 craie fluo

Guide interactif du 6-2 pour l'équipe : rotations animées, défense 6 arrière, balle facile et annonces.

## Mettre en ligne (GitHub Pages)

1. Dépose `index.html`, `stats-coach.html` et ce README à la racine du dépôt (public).
2. *Settings > Pages* : *Deploy from a branch*, branche `main`, dossier `/ (root)`, puis *Save*.
3. Le guide est en ligne à `https://florianmalapel.github.io/VolleyTuto/`.

## Statistiques dans ta feuille Google

`apps-script.gs` n'a pas à être mis sur GitHub : il va dans ta feuille Google.

1. Crée une feuille Google, par exemple « Stats VolleyTuto ».
2. Menu *Extensions > Apps Script*. Remplace le contenu de `Code.gs` par celui de `apps-script.gs`.
3. En haut du script, remplace `'change-moi'` par un mot de passe à toi (la clé de lecture). Enregistre.
4. *Déployer > Nouveau déploiement*. Type : *Application Web*. Exécuter en tant que : *Moi*. Qui a accès : *Tout le monde*. Clique sur *Déployer* et autorise l'accès à ta feuille.
5. Copie l'adresse de l'application Web (elle finit par `/exec`).
6. En haut de `index.html`, colle-la dans `window.STATS_URL='…'`, puis redépose `index.html` sur GitHub.

L'onglet « Visites » de ta feuille se remplit tout seul : date, type, joueur, page, détail.

Si tu modifies le script plus tard : *Déployer > Gérer les déploiements > Modifier (crayon) > Version : Nouvelle version*. L'adresse reste la même.

### Ce qui est enregistré

| Type | Quand |
|---|---|
| `page` | une page du guide est ouverte (même sans prénom choisi) |
| `joueur` | un joueur choisit son prénom |
| `visite` | ce joueur rouvre le guide |
| `vu` | ce joueur ouvre une page |
| `fini` | ce joueur a vu toutes les étapes d'une rotation (ou de la situation de jeu) |
| `temps` | 2 minutes de lecture active |

La fenêtre « Qui es-tu ? » prévient les joueurs que ces visites sont comptées.

## Page de suivi (cachée)

Ouvre `https://florianmalapel.github.io/VolleyTuto/stats-coach.html` et tape ta clé de lecture une fois (elle reste mémorisée sur ton appareil).

Pour chaque joueur : visites, temps de lecture, pages ouvertes, jusqu'où il est allé, rotations vues étape par étape, date de la dernière visite. Plus le fil des dernières activités et les pages les plus vues.

La page relit `index.html` pour connaître l'adresse de la feuille, les joueurs et les pages : rien à modifier dedans. Sans la clé, elle n'affiche rien.
