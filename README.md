# Fitness

![CI](https://github.com/Dalvae/fitness-diego-alvarez-PFY2202/actions/workflows/ci.yml/badge.svg)

Publicada en https://dalvae.github.io/fitness-diego-alvarez-PFY2202/

Sumativa 3 de Desarrollo Frontend II (PFY2202). Es una app en React para ver entrenamientos y armar un plan propio.

La lista de entrenamientos viene de una API REST mock y el detalle (ejercicios, repeticiones y calorias) de una API GraphQL mock con Apollo. Las dos estan hechas con MSW en `src/mocks`.

## Correrlo

```
npm install
npm run dev
```

## Pruebas

Unitarias con Jest y React Testing Library, en `src/__tests__`:

```
npm test
npm run coverage
```

La cobertura me quedo asi:

| Stmts | Branch | Funcs | Lines |
|---|---|---|---|
| 95.41% | 90.74% | 98.3% | 96.36% |

El reporte esta en `coverage/index.html`.

E2E con Cypress, en `cypress/e2e`. Son 6 pruebas: listar, filtrar, ver el detalle, agregar al plan, quitar del plan y un entrenamiento que no existe.

```
npm run e2e
```

Lint:

```
npm run lint
```
