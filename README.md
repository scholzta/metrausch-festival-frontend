# Metrausch Festival — Frontend

Frontend for the Metrausch Festival website. A Vite-powered React SPA written in
TypeScript and styled with Tailwind CSS v4 and shadcn/ui (Radix primitives).

## Stack

| Tool         | Version | Notes                                       |
| ------------ | ------- | ------------------------------------------- |
| React        | 19      |                                             |
| TypeScript   | 5.9     | `strict` + `noUncheckedIndexedAccess`       |
| Vite         | 8       | Dev server on port 5173                     |
| Tailwind CSS | 4       | CSS-first config via `@tailwindcss/vite`    |
| shadcn/ui    | 4.x     | Radix base, `radix-nova` preset, Geist font |
| ESLint       | 10      | Flat config + `typescript-eslint`           |
| Prettier     | 3       | With `prettier-plugin-tailwindcss`          |

> TypeScript is pinned to `~5.9.3` on purpose: `typescript-eslint` does not yet
> support TypeScript 7 (the native port), so type-aware linting would break.

## Getting started

```bash
npm install
cp .env.example .env   # optional, defaults work out of the box
npm run dev
```

The app runs at <http://localhost:5173>.

## Scripts

| Script                 | Description                        |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Start the dev server with HMR      |
| `npm run build`        | Typecheck and build to `dist/`     |
| `npm run preview`      | Serve the production build locally |
| `npm run typecheck`    | Typecheck without emitting         |
| `npm run lint`         | Run ESLint                         |
| `npm run lint:fix`     | Run ESLint with `--fix`            |
| `npm run format`       | Format the codebase with Prettier  |
| `npm run format:check` | Check formatting without writing   |

## Project structure

```
src/
├── components/
│   └── ui/          # shadcn/ui components (generated, do not edit by hand)
├── config/
│   └── site.ts      # static site metadata (name, dates, links)
├── lib/
│   ├── env.ts       # typed access to VITE_* environment variables
│   └── utils.ts     # `cn()` class-name helper
├── App.tsx
├── index.css        # Tailwind + shadcn theme tokens
├── main.tsx
└── vite-env.d.ts    # ImportMetaEnv typing
```

## Path alias

`@/` maps to `src/` — configured in `vite.config.ts`, `tsconfig.json` and
`tsconfig.app.json`:

```ts
import { Button } from '@/components/ui/button'
```

## Environment variables

Only `VITE_*` prefixed variables reach the browser bundle. Never put secrets
here. See `.env.example`:

| Variable            | Default                 | Description                                 |
| ------------------- | ----------------------- | ------------------------------------------- |
| `VITE_API_URL`      | `/api`                  | Base URL for backend API calls              |
| `VITE_PROXY_TARGET` | `http://localhost:3000` | Dev-server proxy target for `/api` requests |
| `VITE_APP_NAME`     | `Metrausch Festival`    | Public site name                            |

In development the Vite dev server proxies `/api/*` to `VITE_PROXY_TARGET`, so
the frontend can call relative `/api/...` paths while the backend repo runs
separately.

## Backend integration

`src/lib/env.ts` exposes the API base URL. A minimal fetch helper:

```ts
import { env } from '@/lib/env'

const response = await fetch(`${env.apiUrl}/bands`)
const { data: bands } = await response.json()
```

## Adding shadcn/ui components

```bash
npx shadcn@latest add button card dialog
```

Components are written into `src/components/ui/` and are excluded from
Prettier formatting so upstream updates stay clean.

## Theming

Colors are CSS variables defined in `src/index.css` (`--background`,
`--foreground`, `--primary`, …) and mapped into Tailwind v4's `@theme inline`.
Dark mode uses the `.dark` class on `<html>`.
