# Code Moderator frontend

Standalone React and TypeScript client with Vite. Only the application shell and smoke test definitions are present. The shell does not call the API. The backend runs separately through Docker.

## Later local setup

Use Node 24 and npm from this directory. The lockfile pins the dependency tree. When development begins, use `npm ci`, then `npm run dev` to serve http://127.0.0.1:5173. The dev proxy forwards relative /api requests to http://127.0.0.1:8000. Override API_PROXY_TARGET in an ignored .env only when needed. Never put provider keys or database secrets in the client.

## Structure and testing

- `src/main.tsx` mounts the client. Keep routing, shared providers and query setup in `src/app` and global styling in `src/styles`.
- Add domain screens and hooks under `src/features/<domain>`, reusable accessible controls under `src/components`, and the generated client and SSE utilities under `src/lib` as phases begin.
- Keep server state in TanStack Query, forms in React Hook Form and Zod, and session credentials in HttpOnly cookies. Clear project caches when identity changes.
- Use `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test` and `npm run build` for later checks. Vitest uses jsdom in tests/unit.
- For future browser tests install Chromium with `npx playwright install chromium`, then use `npm run test:e2e` with port 5173 free. Playwright starts a local server. Run only when ready to launch the app.

Follow the [frontend phases](docs/README.md), [API design](../code-moderator-be/docs/contracts/api.md) and [shared acceptance tests](../code-moderator-be/docs/contracts/acceptance.md). Add heavy UI packages with their features. Deployment is deferred.
