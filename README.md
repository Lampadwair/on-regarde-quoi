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

## Ajouter un titre

Ajouter une ligne dans `catalog.js` ; le format est décrit en haut du fichier. Ne pas changer un identifiant existant : les réponses enregistrées s'y rattachent.
