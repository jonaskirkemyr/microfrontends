# Micro Frontend Project

A micro-frontend monorepo managed with npm workspaces. **Bootstrap** orchestrates the
micro frontends — it chooses, downloads, and mounts the right one in the page — and an
Express **server** serves every app's build output together.

## Workspaces

| Workspace | Stack | Served at | Build output |
| --- | --- | --- | --- |
| [`bootstrap`](./bootstrap) | Vanilla TS + Rollup | `/` | `bootstrap/dist/` |
| [`welcome`](./welcome) | Vue 3 + Vite | `/mfe/welcome/` | `welcome/dist/` |
| [`music`](./music) | React Router (SSR) + Vite | `/mfe/music/` | `music/build/` |
| [`server`](./server) | Express + tsx | — | — |

## Getting started

```sh
npm install
```

## Develop

Each micro frontend can be developed in isolation:

```sh
npm run dev:welcome    # Vue dev server
npm run dev:music      # React Router dev server
npm run dev:bootstrap  # watches bootstrap + runs the Express server
```

## Build & serve

```sh
npm run build   # build every workspace
npm start       # serve all built apps via Express
```

## Lint & format

Biome runs across the repo. `react-router typegen` runs automatically before each
command (via the `pre*` hooks) so generated types are present:

```sh
npm run check    # lint + format
npm run lint
npm run format
```
