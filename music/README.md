# music

The **music** micro frontend — a React Router (SSR) app built with Vite and TypeScript.

Part of the [micro-frontend-project](../README.md) monorepo.

## Develop

From the repo root:

```sh
npm run dev:music
```

Or from this folder:

```sh
npm run dev
```

## Build

```sh
npm run build
```

Output is written to `build/` (`build/client` for static assets, `build/server` for the SSR bundle), which the root Express server serves at `/mfe/music/`.
