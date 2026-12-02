# Projet technique

## Lancement

Pour lancer le projet pendant le dev, il suffit de faire dans votre terminal la commande suivante :

### Clone du dépôt:
```bash
git clone https://github.com/jossweb/projet-technique-l3
cd projet-technique-l3 
```
### Setup du projet
```bash
bun run setup
```
### Lancement du projet en mode de développement
```bash
bun run dev
```
*Cette commande lance à la fois le backend Python et le frontend Svelte.*

## Monorepo

L'application comprend le backend Python dans `/backend`, qui repose sur [uv](https://www.docstring.fr/blog/quest-ce-que-uv-en-python/) pour la gestion de tout l'écosystème autour du backend (run, dépendances, ...). Ce backend utilise FastAPI pour mettre à disposition du frontend des endpoints accessibles via le frontend. Les endpoints doivent être déclarés dans `/backend/src/app/main.py`. Attention, toute la logique métier ne doit pas être implémentée dans ce fichier, pour garder un code propre et ordonné.

Le frontend quant à lui est situé dans `/app`. Ce dernier utilise [Svelte](https://svelte.dev/) couplé à [bun](https://bun.com/), qui va occuper le même rôle que uv occupe dans le backend. Pour définir une nouvelle page dans le front, il vous suffit de définir l'arborescence dans les fichiers de dev. C'est-à-dire que pour créer la page `http://domain.example/demo/test`, il faut définir la page dans `/app/src/routes/demo/test/+page.svelte`.