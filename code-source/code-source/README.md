# Todo Campus

Todo Campus est une petite application full stack utilisee pour un TP GitHub.

Elle permet de consulter, ajouter et terminer des taches d'equipe.

## Prerequis

- Node.js 20 ou plus recent

## Lancer l'application

```bash
npm start
```

Ouvrir ensuite :

```text
http://localhost:3000
```

## Structure

- `server.mjs` : serveur HTTP et routes API
- `src/task-service.mjs` : logique metier des taches
- `src/tasks-store.mjs` : donnees en memoire
- `public/index.html` : interface web
- `public/app.js` : logique frontend
- `public/styles.css` : styles

Les donnees sont stockees en memoire. Elles sont remises a zero a chaque redemarrage du serveur.
