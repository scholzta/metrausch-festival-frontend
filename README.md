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
│   ├── layout/       # SiteHeader, BrandMark, Canopy, TreeLine, Rune, …
│   └── ui/          # shadcn/ui components (generated, do not edit by hand)
├── config/
│   ├── navigation.ts # nav items and their runes
│   └── site.ts       # site metadata, plus derived days and year
├── hooks/
│   └── use-bands.ts  # loads the lineup from the API
├── lib/
│   ├── api.ts        # typed API client
│   ├── env.ts        # typed access to VITE_* environment variables
│   └── utils.ts      # `cn()` class-name helper
├── App.tsx
├── index.css        # Tailwind + shadcn theme tokens, Metrausch palette
├── main.tsx
└── vite-env.d.ts    # ImportMetaEnv typing
```

## Theme

The site is an old wood at dusk: canopy, bark and moss, with gold leaf catching
the last light. The palette lives in `src/index.css` and sits alongside the
shadcn semantic tokens, which stay intact so the component library keeps
working. The document is permanently in dark mode (`<html class="dark">`).

| Token                 | Meaning                     |
| --------------------- | --------------------------- |
| `--color-canopy-*`    | The dark above the trees    |
| `--color-moss-*`      | What grows in the clearing  |
| `--color-fern-*`      | Leaves and fireflies        |
| `--color-bark-*`      | The ground underfoot        |
| `--color-gold-*`      | Sunlight through the leaves |
| `--color-forest-deep` | The far edge of the wood    |

Two typefaces carry the mood:

| Token            | Typeface             | Use                    |
| ---------------- | -------------------- | ---------------------- |
| `--font-display` | Cinzel Variable      | Headings, nav, buttons |
| `--font-body`    | EB Garamond Variable | Body copy              |

```tsx
<h1 className="text-gilded font-display tracking-[0.1em] uppercase">…</h1>
```

### Derived festival details

`src/config/site.ts` holds the dates; the day list, the Roman-numeral year and
the day count are derived from them, so changing `site.dates` updates
everywhere:

```ts
site.dates = { start: '2027-05-27', end: '2027-05-30' }

festivalDays // → Thu 27 May, Fri 28 May, Sat 29 May, Sun 30 May
festivalYearRoman // → 'MMXXVII'
festivalTagline // → '4 days. One sacred ground. Pure electronic music.'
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

`src/lib/api.ts` wraps this in a typed client (`apiFetch`) that throws
`ApiError` with the backend's error code and message, and
`src/hooks/use-bands.ts` shows the loading/error/data pattern.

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
