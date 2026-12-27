# Changelog

Tous les changements notables de ce projet sont documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).

## [2.0.2] - 2026-12-27

### Corrigé

- Republication de la version pour corriger l'absence d'affichage du README sur la page npm (bug d'indexation côté npmjs.com). Aucun changement de code.

## [2.0.1] - 2026-11-30

### Corrigé

- Implémentation réelle des types génériques `P`, `ResBody`, `ReqBody` et `ReqQuery` annoncés dans la version 2.0.0.
- Le handler retourné est désormais typé `RequestHandler` et directement utilisable dans Express.
- Les erreurs synchrones sont transmises à `next()`.
- Support natif des ES Modules : les conditions `import` et `require` pointent vers des builds distincts.
- Fichier `LICENSE` complété (il était vide).

### Ajouté

- Seuil de couverture de tests fixé à 100 % dans Jest.
- Matrice CI pour `@types/express` v4 et v5.

### Documentation

- Correction de l'exemple JavaScript : `require` retourne un objet exposant `asyncHandler`.
- Alignement des exemples TypeScript sur les quatre paramètres génériques.

## [2.0.0] - 2024-02-01

### Breaking Changes

- Migration complète vers TypeScript
- Le fichier `index.js` est remplacé par `dist/index.js` (compilation TypeScript)

### Nouvelles fonctionnalités

- Support TypeScript complet avec les types Express
- Compilation TypeScript stricte activée

### Tests

- Suite de tests Jest complète avec 11 tests
- Couverture de tous les cas d'utilisation
- Tests automatisés via GitHub Actions

### Tooling

- ESLint configuré avec des règles TypeScript strictes
- Prettier pour le formatage automatique du code
- Configuration EditorConfig pour la cohérence IDE
- Scripts npm automatisés (build, test, lint, format)

### Package

- Métadonnées npm complètes (engines, exports, keywords)
- Peer dependencies pour Express
- Publication automatique via GitHub Actions

### Documentation

- README.md avec exemples TypeScript complets
- LICENSE MIT
- Ce fichier CHANGELOG

## [1.0.6] - 2024-02-01

### Version initiale

- Support JavaScript uniquement
- Fonction `asyncHandler` de base pour Express
- Gestion automatique des erreurs dans les fonctions asynchrones
