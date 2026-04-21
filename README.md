# buildrift_node_express_react_scss

A starter project scaffolded from a Buildrift template.

## Stack

- React 19 + Vite
- SCSS
- Express (Node.js)
- TypeScript
- fluxo-ui

## Getting started

```bash
pnpm install
cp .env.example .env
pnpm start
```

The dev server starts on port 5005 (backend) and 5173 (frontend) by default. Change `PORT` / `VITE_PORT` in `.env` to override.

## Scripts

- `pnpm start` — run dev server(s)
- `pnpm build` — production build
- `pnpm lint` / `pnpm lint:fix` — ESLint
- `pnpm format` / `pnpm format:fix` — Prettier
- `pnpm typecheck` — TypeScript project check

## HTTPS for local dev

Set `USE_HTTPS=true` in `.env`. The `setup:certs` script generates a local cert via `mkcert` into `.cert/` (gitignored).

## Publishing the project to your Git remote

After Buildrift initializes this project, it sets up `git` with no remote. To push to your own Git host:

```bash
git remote add origin https://github.com/<user-name>/<your-repo>.git
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

> This project was initiated using **Buildrift**.
