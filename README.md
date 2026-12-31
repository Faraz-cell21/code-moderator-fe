# Code Moderator frontend

This React and TypeScript project currently renders the workspace shell. It runs without the backend and makes no API calls.

## Run locally

Use Node.js 24 and npm from this directory.

```sh
npm ci
npm run dev
```

Open [the workspace](http://127.0.0.1:5173). Vite proxies requests under `/api` to `http://127.0.0.1:8000`. The default needs no configuration. To use another backend, set `API_PROXY_TARGET` in a local `.env.local` file. Keep credentials in the backend.

## Verify a change

```sh
npm run check
```

This runs ESLint, Prettier, Vitest, TypeScript and the Vite production build. The build goes to `dist/`. Use `npm run preview` to serve it locally.

For the browser smoke test, install the matching Chromium headless shell once and again after Playwright upgrades.

```sh
npx playwright install --only-shell chromium
npm run test:e2e
```

Playwright starts its own Vite server on port 5174. You can leave the development server running.

## Project layout

- `src/main.tsx` mounts the app from `src/app/App.tsx`. Global styles live in `src/styles/base.css`.
- `tests/unit` contains Vitest component tests using jsdom. `tests/e2e` contains Playwright tests.
- The [frontend roadmap](docs/README.md) covers planned features and links to the shared contracts in the sibling backend repository.
