# On regarde quoi

Une app pour choisir à deux un film ou une série que vous n'avez pas encore vus.

- **Pour vous** : des suggestions jamais vues, rangées par catégorie (pépites méconnues, films, épisodes courts, mini-séries…).
- **Swiper** : chacun répond « Envie », « Non » ou « Déjà vu ».
- **Liste** : les titres que vous voulez voir tous les deux.
- **Goûts** : vos genres, vos avis et le lien pour synchroniser deux téléphones.

Les affiches viennent de TVmaze (séries) et de Wikipédia (films), listées dans `posters.js`.

Aucun compte ni serveur : les réponses restent dans le navigateur de chaque appareil.

## Lancer en local

```sh
python3 -m http.server
```

Puis ouvrir http://localhost:8000. Il n'y a rien à compiler.

## Catalogue élargi

`scripts/build-catalog.mjs` fabrique `data/catalog.json` (plus d'un millier de titres) chaque lundi, via l'action GitHub « Catalogue ». On peut aussi la lancer à la main depuis l'onglet Actions.

- Sans réglage, il prend les séries sur TVmaze et les films sur Wikidata et Wikipédia.
- Avec un secret `TMDB_KEY` (clé API ou jeton de lecture TMDB, dans Settings > Secrets and variables > Actions), il prend tout sur TMDB, en français. La clé ne quitte jamais GitHub et n'apparaît pas sur le site.

Ce produit utilise l'API TMDB mais n'est ni soutenu ni certifié par TMDB.

## Ajouter un titre

Ajouter une ligne dans `catalog.js` ; le format est décrit en haut du fichier. Ne pas changer un identifiant existant : les réponses enregistrées s'y rattachent.
