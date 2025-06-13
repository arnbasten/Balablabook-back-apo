# Projet BlaBlaBook

## Prérequis

- Node.js version 18
- PostgreSQL version 15

Plus tard, une version avec Docker sera disponible.

## Installation des dépendances

```bash
npm i
```

## Configuration de la base de données

Créez un fichier `.env` à la racine du projet avec le contenu suivant (ou copier le .env.example existant):

```env
PORT=3000
DATABASE_URL=postgres://<db_username>:<db_password>@localhost:5432/<db_name>
```

## Init et Seeding de la base de données

```bash
psql -U <db_username> -d <db_name> -f data/create.sql  # Et renseigner le mot de passe quand le terminal le demande
psql -U <db_username> -d <db_name> -f data/seeding.sql 
```

## Démarrage du serveur

```bash
npm run dev
```

## Informations supplémentaires

Se placer sur la branche `dev` avec `git checkout dev` pour avoir la version de développement du projet.
Sinon `main` pour la version de production.
