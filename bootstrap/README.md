# bootstrap

The micro-frontend **orchestrator** — a vanilla TypeScript app, bundled with Rollup,
that chooses, downloads, and mounts the right micro frontend in the page.

Part of the [micro-frontend-project](../README.md) monorepo.

## Develop

From the repo root (watches bootstrap and runs the Express server):

```sh
npm run dev:bootstrap
```

Or just watch this workspace's bundle:

```sh
npm run dev
```

## Build

```sh
npm run build
```

Output is written to `dist/` (the bundle plus `index.html`), which the root Express
server serves at `/`.
