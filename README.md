# Next.js Template

Production-ready starter for building authenticated SaaS-style apps with Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, TanStack Query, Zustand, axios, react-hook-form, zod, and SEO defaults.

## What is included

- App Router structure under `src/app`
- Landing page, auth routes, protected dashboard routes, and settings pages
- Typed axios API client with cookie-based refresh handling
- TanStack Query provider and React Query Devtools in development
- Theme provider with light/dark/system mode
- shadcn/ui components using the Radix Nova registry style
- Centralized site metadata, sitemap, robots, manifest, and JSON-LD helpers
- Strict TypeScript, ESLint, path alias `@/*`, and pnpm lockfile

## Getting Started

Install dependencies:

```bash
pnpm install
```

Create your local environment file:

```bash
cp .env.example .env.local
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Template setup checklist

After creating a new project from this template:

1. Rename the project in `package.json`.
2. Update the values in `src/lib/seo/site.ts`.
3. Copy `.env.example` to `.env.local` and point `NEXT_PUBLIC_API_URL` at your backend.
4. Replace `public` assets and `src/app/favicon.ico` with your brand assets.
5. Update auth API contracts in `src/features/auth/types` and `src/features/auth/services/authService.ts` if your backend differs.
6. Run `pnpm check` before shipping.

## Scripts

```bash
pnpm dev        # Start local dev server
pnpm build      # Create production build
pnpm start      # Start production server
pnpm lint       # Run ESLint
pnpm typecheck  # Run TypeScript without emitting files
pnpm check      # Run lint + typecheck
```

## Project structure

```txt
src/app                  Route groups, metadata routes, and root layout
src/components/layout    Header, sidebar, auth guard, theme toggle
src/components/providers App-level providers
src/components/ui        shadcn/ui components
src/features             Feature modules: landing, auth, dashboard, settings
src/hooks                Shared React hooks
src/lib/api              API client and endpoint constants
src/lib/seo              Site config, metadata, sitemap helpers, JSON-LD
src/lib/types            Shared TypeScript types
```

## Notes

This template uses the local Next.js 16 docs in `node_modules/next/dist/docs` as the source of truth for current framework conventions. Keep `AGENTS.md` in the repo so future AI-assisted edits read those docs before changing Next.js code.
