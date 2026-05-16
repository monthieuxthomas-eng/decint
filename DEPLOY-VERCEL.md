# Déploiement Vercel 100% serverless

1. Créez une base PostgreSQL (Neon, Supabase, PlanetScale...)
2. Exécutez le script db_schema.sql pour créer les tables.
3. Renseignez la variable PG_CONNECTION_STRING dans .env.local (Vercel > Project Settings > Environment Variables).
4. Poussez le dossier client/ sur GitHub (racine du projet Vercel).
5. Vercel détecte React + API serverless, build et déploie tout automatiquement.
6. Les appels API côté frontend sont faits sur /api/orders (aucun localhost).

Pour toute question, contactez : leposterideal@gmail.com
