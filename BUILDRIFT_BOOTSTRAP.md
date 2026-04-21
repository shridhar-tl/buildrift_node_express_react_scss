# Bootstrap checklist

This file is a one-time initialization checklist for this freshly-cloned project. Work through every item below **before** you start implementing features, then **delete this file** as the final step.

Treat the requirements document as the source of truth for project title, description, branding decisions, auth needs, database choice, etc. — derive the values you fill in from there, not from your imagination.

## Checklist

1. **Set the project title everywhere it is hard-coded to the template default.** The template ships with "Buildrift Starter" as a placeholder. Derive a real project title from the requirements document and replace it in:
   - `index.html` → the `<title>` tag and the `<meta name="description">` content
   - `README.md` → the `# <title>` heading on the first line and the opening description paragraph
   - `package.json` → the `name` field (kebab-case, lowercase, no spaces) and the `description` field (one clear sentence describing what the project does — the template value is a placeholder)
2. **Fill in `index.html` metadata.** Always set `<meta name="theme-color">` to an accent color that fits the project's brand. If (and only if) the project is a public-facing website that will be shared on social platforms, also add `<meta property="og:title">`, `<meta property="og:description">`, and `<meta property="og:type" content="website">` — skip these for internal tools, browser extensions, dashboards, and other non-shareable apps.
3. **Replace `public/favicon.svg`** with an SVG that represents the project. Decide the best visual for the use case — it could be a project-initial on a gradient, an abstract mark, or a domain-specific icon. Keep it a square 32×32 viewBox and avoid dependencies on external fonts or remote assets.
4. **Brand the landing shell in `src/App.tsx`** so the welcome title and tagline reflect the actual project. The template ships with only a title and tagline — do not re-introduce placeholder buttons or decorative blocks; first real phase of work will build the real UI.
5. **Tune the color tokens in `src/index.scss`** — update `--color-accent`, `--app-bg`, and related CSS custom properties so the palette fits the project's brand. The dark-mode values live in the `body.mode-dark` block in the same file.
6. **Decide on dark mode based on the requirements.** If the project does not need a dark mode, remove `class="mode-dark"` from `<body>` in `index.html` and delete the `body.mode-dark` block from `src/index.scss`. If the project does need dark mode, keep the `.mode-dark` convention as-is and expose a toggle in the UI that adds/removes this class on `document.body`.
7. **Decide on authentication based on the requirements.** A generic JWT bearer-token middleware is pre-wired at `backend/middlewares/authMiddleware.ts`. If the project does not need auth, delete that file and remove `jsonwebtoken` + `@types/jsonwebtoken` from `package.json` dependencies. If the project does need auth, keep the file, attach it to the protected routes, and make sure `JWT_SECRET` (plus optional `JWT_ISSUER` / `JWT_AUDIENCE`) are listed in `.env.example` with real guidance on how the user should populate them.
8. **Set up the database only if the requirements name one.** If the requirements specify a database, install the matching driver, add a `backend/common/db.ts` (server) or `src/services/db.ts` (client) module, and wire its initialization into `backend/common/initialize.ts`. If the requirements do not mention a database, skip this step — do not install one speculatively.
9. **Delete this `BUILDRIFT_BOOTSTRAP.md` file** once every item above has been addressed. It is a one-time bootstrap checklist and is not meant to remain in the project.
