# async-express-error

[![npm version](https://badge.fury.io/js/async-express-error.svg)](https://www.npmjs.com/package/async-express-error)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![CI](https://github.com/J2mCoder/async-express-error/actions/workflows/ci.yml/badge.svg)](https://github.com/J2mCoder/async-express-error/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/J2mCoder/async-express-error/branch/main/graph/badge.svg)](https://codecov.io/gh/J2mCoder/async-express-error)

## Description

`async-express-error` est une bibliothèque utilitaire pour Express.js qui centralise la gestion des erreurs des fonctions asynchrones. Elle enveloppe un handler asynchrone et transmet automatiquement ses erreurs au middleware `next()` d'Express, sans try/catch dans chaque route.

Le support TypeScript est complet, avec des types génériques alignés sur ceux d'Express.

## Fonctionnalités

- Gestion automatique des erreurs asynchrones et synchrones
- Support TypeScript complet avec types génériques
- Suite de tests Jest complète
- Aucune dépendance à l'exécution
- Compatible avec Express 4 et 5

## Installation

```bash
npm install async-express-error
```

### Formats de module

Le paquet fournit deux builds, sélectionnés automatiquement par Node et les bundlers :

- CommonJS : `require("async-express-error")`
- ES Modules : `import asyncHandler from "async-express-error"`

Les deux formats exposent `asyncHandler` en export par défaut et en export nommé.

## Utilisation

### JavaScript

```javascript
const express = require("express");
const { asyncHandler } = require("async-express-error");

const app = express();

// Exemple d'une route utilisant async-express-error
app.get(
  "/users/:id",
  asyncHandler(async (req, res) => {
    const user = await getUserById(req.params.id);
    res.json(user);
  })
);

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(3000);
```

### TypeScript (recommandé)

```typescript
import express, { NextFunction, Request, Response } from "express";
import asyncHandler from "async-express-error";

const app = express();

// Avec types génériques pour une meilleure sécurité de type
interface UserParams {
  id: string;
}

interface User {
  id: string;
  name: string;
  email: string;
}

app.get(
  "/users/:id",
  asyncHandler<UserParams, User>(async (req, res) => {
    // req.params.id est typé comme string
    const user = await getUserById(req.params.id);
    // res.json attend un objet de type User
    res.json(user);
  })
);

// Middleware de gestion des erreurs typé
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});
```

### Exemples avancés

#### Avec body et query typés

```typescript
import asyncHandler from "async-express-error";

interface CreateUserBody {
  name: string;
  email: string;
}

interface SearchQuery {
  q: string;
  limit?: string;
}

interface UserListResponse {
  users: User[];
  total: number;
}

app.post(
  "/users",
  asyncHandler<Record<string, never>, User, CreateUserBody>(async (req, res) => {
    // req.body est typé comme CreateUserBody
    const { name, email } = req.body;
    const newUser = await createUser({ name, email });
    res.status(201).json(newUser);
  })
);

app.get(
  "/search",
  asyncHandler<Record<string, never>, UserListResponse, never, SearchQuery>(
    async (req, res) => {
      // req.query est typé comme SearchQuery
      const { q, limit } = req.query;
      const users = await searchUsers(q, parseInt(limit || "10"));
      res.json({ users, total: users.length });
    }
  )
);
```

#### Avec plusieurs middlewares

```typescript
const validateUser = asyncHandler(async (req, res, next) => {
  const user = await getUserByToken(req.headers.authorization);
  req.user = user;
  next();
});

app.get(
  "/protected",
  validateUser,
  asyncHandler(async (req, res) => {
    res.json({ message: "Accès autorisé", user: req.user });
  })
);
```

## API

### `asyncHandler(fn)`

Enveloppe une fonction asynchrone Express pour capturer automatiquement les erreurs et les transmettre à `next()`.

Les erreurs levées de manière synchrone ou asynchrone sont transmises au middleware d'erreur d'Express.

#### Paramètres de type générique

- `P` : type des paramètres de route (`req.params`)
- `ResBody` : type du corps de réponse (`res.json()`)
- `ReqBody` : type du corps de requête (`req.body`)
- `ReqQuery` : type des paramètres de requête (`req.query`)

Les valeurs par défaut reprennent celles des types Express. Les paramètres génériques sont optionnels : `asyncHandler(fn)` fonctionne sans annotation.

#### Paramètres

- `fn` : `AsyncRequestHandler<P, ResBody, ReqBody, ReqQuery>` — la fonction asynchrone à envelopper

#### Retour

`RequestHandler<P, ResBody, ReqBody, ReqQuery>` : un handler directement utilisable dans `app.get()`, `app.post()`, etc.

## Contribution

Les contributions sont les bienvenues.

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

### Développement local

```bash
# Installation des dépendances
npm install

# Compilation TypeScript
npm run build

# Lancer les tests
npm test

# Lancer les tests en mode watch
npm run test:watch

# Linter
npm run lint

# Formater le code
npm run format
```

## CI/CD

Ce projet utilise GitHub Actions pour l'intégration et le déploiement continus.

### Workflows

- **CI** : exécute les tests, le linting et le build sur chaque PR et push, avec Node 18, 20 et 22 ainsi que `@types/express` v4 et v5
- **Publish** : publie automatiquement sur npm et crée une release GitHub

### Publier une nouvelle version

```bash
# Créer un nouveau tag (patch, minor ou major)
npm version patch

# Pousser le tag
git push origin main --tags

# GitHub Actions publie automatiquement sur npm
```

**Configuration requise** : ajouter le secret `NPM_TOKEN` dans les paramètres GitHub du repository. Voir [NPM_SETUP.md](.github/NPM_SETUP.md) pour les instructions.

## Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## Changelog

Voir [CHANGELOG.md](CHANGELOG.md).
