# Code Moderator frontend

Code Moderator is a local-first workspace for exploring legacy repositories and reviewing proposed changes. The frontend uses React, TypeScript and Vite, with Bun for package management and scripts.

The current release renders the workspace shell without calling the [FastAPI backend](https://github.com/Faraz-cell21/code-moderator-be). The [roadmap](docs/README.md) covers planned repository imports, code navigation, evidence-backed answers and patch review.

## Run locally

Use Bun 1.4.4 and Node.js 24. Bun manages dependencies and runs scripts. Node runs the existing Vite and test tooling. From the repository root, run

```sh
bun install --frozen-lockfile
bun run dev
```

Open [the workspace](http://127.0.0.1:5173). Vite proxies requests under `/api` to `http://127.0.0.1:8000`. The default needs no configuration. To use another backend, set `API_PROXY_TARGET` in a local `.env.local` file. Keep credentials in the backend.

The [Phase 0 preview](http://127.0.0.1:5173/docs/preview.html) walks through two sample findings, their source and simulated patch decisions. It runs on the development server only. See the [handoff](docs/phase-0.md).

## Verify a change

```sh
bun run check
```

This runs ESLint, Prettier, Vitest, TypeScript and the Vite production build. The build goes to `dist/`. Use `bun run preview` to serve it locally. For unit tests alone, use `bun run test` to invoke Vitest.

For the browser smoke test, install the matching Chromium headless shell once and again after Playwright upgrades.

```sh
bunx playwright install --only-shell chromium
bun run test:e2e
```

Playwright starts its own Vite server on port 5174. You can leave the development server running.

## Manage dependencies

Use `bun add <package>` for runtime dependencies, `bun add -d <package>` for development tools and `bun remove <package>` to remove a package. Commit `package.json` and `bun.lock` together.

## Project layout

- `src/main.tsx` mounts the app from `src/app/App.tsx`. Global styles live in `src/styles/base.css`.
- `tests/unit` contains Vitest component tests using jsdom. `tests/e2e` contains Playwright tests.
