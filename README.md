# Nadège Monique — nadegemonique.com

Projet Next.js indépendant contenant uniquement le portfolio Nadège Monique, ses données et ses trois images. Le design, les interactions et les polices locales sont conservés. Les mentions de démonstration ont été retirées.

## Développement

```sh
npm ci
npm run dev -- --port 3009
```

Le portfolio est servi à `/` ; `/nadege-monique` redirige vers `/`.

## Docker et Dokploy

```sh
docker build -t nadege-monique .
docker run -d --name nadege-monique --restart unless-stopped -p 3000:3000 nadege-monique
```

Dépôt GitHub : `mbokodev/nadege-monique`, branche `main`. Type de build : Dockerfile, fichier `Dockerfile`, contexte `.`, port du conteneur `3000`.

Le domaine prévu est `nadegemonique.com`, configuré par défaut dans le build. Activer HTTPS Let's Encrypt après vérification DNS.

Le formulaire prépare un message via `mailto:` ; le visiteur vérifie et envoie depuis sa messagerie. Aucun envoi automatique côté serveur. Le SEO technique autorise l’indexation sur `nadegemonique.com`. Voir `docs/seo.md` pour le sitemap et les étapes Google Search Console.

Ajouter un webhook GitHub pour les événements push afin de déployer automatiquement `main` une fois le service Dokploy configuré. Ne jamais ajouter son URL secrète au dépôt.
