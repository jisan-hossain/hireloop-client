<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# hireloop-client

Next.js 16 App Router frontend (React 19, TS strict, Tailwind v4, shadcn) with better-auth on MongoDB. Early stage: one page, one UI component, no tests. Product spec lives outside the repo (`~/Desktop/hireloop-resources/Project requirements.md`).

## Commands

- `npm run dev` — dev server. `next dev` also rewrites the managed block at the top of this file; keep it committed.
- `npm run lint` / `npm run typecheck` — the only checks that exist (no test runner, no CI).
- `npm run format` — Prettier over `**/*.{ts,tsx}` only. Style: no semicolons, double quotes, LF, width 80.
- `npm run build` — run when route or server wiring changes; it warns (not fails) on missing Google OAuth env.
- `npx shadcn@latest add <name>` — adds components to `components/ui` using `components.json`.

## Layout

- `app/` — App Router. `app/layout.tsx` owns fonts, `ThemeProvider`, and `<SiteNavbar />`.
- `components/ui/` — shadcn components; `components/site-navbar.tsx` — public nav; `hooks/`, `lib/` — shared code.
- `app/images/` — static images imported directly (`import logo from "@/app/images/logo.png"`), not `public/`.
- `@/*` maps to the repo root (`@/lib/auth`, `@/components/ui/button`), not `src/`.
- Navbar links to `/jobs`, `/companies`, `/pricing`, `/sign-in`, `/sign-up` — those pages do not exist yet; 404s are expected until they are built.

## Conventions that differ from defaults

- shadcn style is `base-nova` on **Base UI** (`@base-ui/react`), not Radix. No `asChild`: components take a `render` prop (`<Button render={<Link href="/sign-up" />} nativeButton={false}>`). Add `nativeButton={false}` whenever the rendered element is not a real `<button>`, or Base UI logs a browser error. Read the bundled markdown docs in `node_modules/@base-ui/react/docs/` before using a primitive.
- `cn` is re-exported from the `cn` package (`lib/utils.ts`); `components/ui/*` import it directly from `"cn"`.
- Tailwind v4 is CSS-first: theme tokens, radius scale, and the `dark` variant live in `app/globals.css` via `@theme inline`. There is no `tailwind.config.*`.
- Brand indigo is a token: `--brand` in `:root` + `--color-brand` in `@theme inline`, used as `bg-brand` / `text-brand`. Reuse it instead of hardcoding blue-600.
- Dark mode is class-based; pressing `d` toggles it globally (`components/theme-provider.tsx`). Style with tokens (`bg-card`, `text-muted-foreground`) so both themes work.
- `components/ui/button.tsx` sizes use `has-data-[icon=…]` / `in-data-[slot=…]` selectors; match that pattern when adding variants.

## Auth

- Server: `lib/auth.ts` (`betterAuth` + `mongodbAdapter`), client: `lib/auth-client.ts`, handler: `app/api/auth/[...all]/route.ts` (`toNextJsHandler`). Don't add other auth route files.
- Mongo URI is hardcoded to `mongodb://localhost:27017/database`; local MongoDB must be running for sign-up/sign-in.
- Gitignored `.env` needs `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. Never commit, log, or print these values.
- Gotcha: `lib/auth-client.ts` calls `createAuthClient` twice — `authClient` (with `baseURL`) and bare `signIn`/`signUp`/`useSession` from a second client with no options. Prefer `authClient.*` in new code.

## Next.js 16 notes

Verified against the bundled docs: `params`/`searchParams` are `Promise`s and must be awaited; `middleware.ts` is deprecated in favor of a root `proxy.ts`.

`CLAUDE.md` just imports this file — edit only `AGENTS.md`.
