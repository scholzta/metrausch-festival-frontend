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

## Routing

The site is a single-page app with real routes, handled by React Router 8.
`src/router.tsx` holds the route table.

| Path                       | Page                    | Data                                      |
| -------------------------- | ----------------------- | ----------------------------------------- |
| `/`                        | `home-page`             | `/api/bands`                              |
| `/lineup`                  | `lineup-page`           | `/api/bands`                              |
| `/timetable`               | `timetable-page`        | `/api/timetable`                          |
| `/stages`                  | `stages-page`           | `/api/locations`                          |
| `/merch`                   | `merch-page`            | `/api/merch`                              |
| `/tickets`                 | `tickets-page`          | `/api/tickets/kinds`, `/api/tickets/mine` |
| `/grimoire`                | `grimoire-page`         | — (static)                                |
| `/login`                   | `login-page`            | `/api/auth/login`                         |
| `/register`                | `register-page`         | `/api/auth/register`                      |
| `/account`                 | `account-page`          | any signed-in user                        |
| `/dashboard`               | `dashboard-shell`       | moderators and admins                     |
| `/dashboard/ticket-orders` | `ticket-orders-section` | moderators and admins                     |
| `/dashboard/merch-orders`  | `merch-orders-section`  | moderators and admins                     |
| `/dashboard/bands`         | `bands-section`         | moderators and admins                     |
| `/dashboard/activities`    | `activities-section`    | moderators and admins                     |
| `/dashboard/merchandise`   | `merchandise-section`   | moderators and admins                     |
| `/dashboard/schedule`      | `schedule-section`      | moderators and admins                     |
| `/admin`                   | `admin-page`            | admins only                               |
| `/settings`                | `settings-page`         | signed in                                 |
| `/auth/callback`           | `auth-callback-page`    | the return from Google sign-in            |
| anything else              | `not-found-page`        | — (404)                                   |

Every page lives in `src/pages/`, and `RootLayout` wraps them all in the
header and footer. The header's active link comes from React Router's
`NavLink`, so it follows the URL without any state of its own.

### The 404 adventure

The page for a path that does not exist is a small text adventure: a
terminal with a scene, a description of it, and buttons for what may be
done there.

| File                          | What it holds                        |
| ----------------------------- | ------------------------------------ |
| `config/lost-adventure.ts`    | The scenes, the choices and the keys |
| `hooks/use-lost-adventure.ts` | The state of the walk                |
| `hooks/use-typewriter.ts`     | The text that prints itself          |
| `components/lost/`            | The terminal window and the game     |

A scene is a place and a list of choices:

```ts
{
  id: 'fernGlen',
  choices: [
    { id: 'cross', to: 'bellHollow' },
    { id: 'listen', sets: ['heardBell'] },
    { id: 'back', to: 'deadPath' },
  ],
}
```

The words live in the translation files, under paths that follow from the
ids:

```
notFound.game.scenes.<sceneId>.title
notFound.game.scenes.<sceneId>.text
notFound.game.scenes.<sceneId>.choices.<choiceId>
notFound.game.scenes.<sceneId>.outcomes.<choiceId>
notFound.game.items.<itemId>
```

So a new scene is two steps: add it to `lostAdventure.scenes` and write its
words in `src/locales/en.json` and `src/locales/de.json`.

A choice may do a few things:

| Field             | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `to`              | The scene it leads to                           |
| `once`            | It is offered a single time                     |
| `gives` / `takes` | Things in the bag                               |
| `sets` / `clears` | Flags that stay raised, or are lowered          |
| `requiresItems`   | It is only offered with those things in the bag |
| `requiresFlags`   | It is only offered once those flags are raised  |
| `ends`            | Taking it finishes the walk                     |

A choice without an outcome prints nothing, so a scene can be put together
without words for every one of its buttons.

### The tools

Clicking the profile name in the header opens a menu with:

| Where to                               | Who                                      |
| -------------------------------------- | ---------------------------------------- |
| **The Vault** (`/account`)             | anyone signed in                         |
| **Moderator Dashboard** (`/dashboard`) | moderators and admins                    |
| **Admin Dashboard** (`/admin`)         | admins only                              |
| **Settings** (`/settings`)             | anyone signed in — a placeholder for now |

The moderator dashboard is one page with a menu down the side, which becomes
a scrolling row on a narrow screen:

| Section           | What it holds                                                            |
| ----------------- | ------------------------------------------------------------------------ |
| **Ticket Orders** | Every order of tickets, with a **Paid** and an **Arrived** tick-box each |
| **Merch Orders**  | Every order of wares, with a **Paid** and a **Given out** tick-box each  |
| **Bands**         | Every act on the bill, and a form to add or change one                   |
| **Activities**    | Everything else on the programme, and a form to add or change one        |
| **Merchandise**   | Every ware on the stall, and a form to add or change one                 |
| **Schedule**      | The timetable, and a form to put something on it                         |

> **Deployment note.** A single-page app needs its host to fall back to
> `index.html` for unknown paths, or a hard refresh on `/lineup` will 404.
> `vite preview` already does this. For nginx:
> `try_files $uri $uri/ /index.html;`

## Authentication

`src/context/auth-context.tsx` holds the signed-in user and wraps the router
in `main.tsx`. Read it with the `useAuth()` hook:

```tsx
const { user, loading, login, logout, hasRole, isStaff } = useAuth()

if (!user) return null
if (hasRole('ADMIN')) { … }
```

The session token is kept in `localStorage` and sent as an
`Authorization: Bearer` header by `src/lib/api.ts`. The token store lives in
its own module (`src/lib/token.ts`) so the API client and the auth module do
not import each other.

`RequireRole` guards a route behind a session, and optionally behind a role:

```tsx
{
  path: 'admin',
  element: (
    <RequireRole roles={['ADMIN']}>
      <AdminPage />
    </RequireRole>
  ),
}
```

It sends a visitor without a session to `/login`, remembering where they were
going, and to `/account` when their role is not enough.

Sign-in works with an email and password, and with Google. The Google button
only appears when the server has been given credentials — see the backend
README.

### Adding to the bill

Moderators and admins have two pages for building the programme, reached from
"The gate" in the user menu.

**`/moderation/programme`** — put something on the bill, or change what is
already there:

- **An act** — a new band. Name and genre are all that is needed; links and
  a description can be added.
- **Something to do** — an activity such as a workshop or a market.

Both forms take a picture, either by uploading a file or by giving the
address of one that is already online. Uploads go to
`POST /api/staff/uploads`, which answers with the path of the stored file.
In development the Vite dev server proxies `/uploads` to the API as well as
`/api`, so a picture stored by the backend is found at the same address.

Below the form is everything already on the programme. **Change** puts an
item into the form to be edited, and the form saves over it in place.

**`/moderation/schedule`** — a time and a place. Pick an act or an activity,
one of the four stages, a day, and a start and end time.

The day list comes from `site.dates`, so the form can only offer days the
festival actually runs. A set that ends earlier than it starts is taken to
run past midnight and finish the next morning, which is how most sets at a
festival actually go.

### The merch shop

`/merch` is the shop. Each ware shows its picture, its price, and the sizes
and colours it is made in — an item with only one size shows only that, and
one with neither is just a thing. A ware cannot be added to the basket until
the options are chosen.

The basket lives in `src/context/basket-context.tsx` and is kept in
`localStorage`, so it survives a reload. Placing the order asks the API to
price it: the shop never decides what something costs, and the total that
comes back is the one that is charged. Nothing is taken until the wares are
handed over at the stall, so an order is marked `PENDING` until a moderator
marks it collected.

`/moderation/merch` is where staff add wares — name, price, picture, and the
sizes and colours as comma-separated lists — change them, and take down the
ones that are gone.

### Tickets

`/tickets` is the ticket shop, and it is three steps, because a ticket is for
a person and not for a wallet. **Nothing is bought until the last step.**

1. **First, choose.** Each kind of ticket is on sale with its price and the
   days it covers. _Add one_ puts it in your selection.
2. **Then, say who for.** Every ticket you have chosen needs the name and
   the birthdate of the guest who will use it. The selection is kept in
   `localStorage`, so a reload does not lose it.
3. **Then, check out.** One button, enabled only when every guest is named.
   The tickets are bought, priced by the server, and given a code each.

Your bought tickets are listed underneath, with their code and whether they
have been paid for. A guest who is under the minimum age is flagged, so the
staff know to ask for identification.

In **the Vault** (`/account`) each ticket is shown in full: the kind of ticket
it is and the days it covers, who it is for and when they were born, whether
it is **still valid** — that is, whether any of the days it covers have not
yet passed — whether it has been **used**, and whether it has been **paid for**.

`/moderation/tickets` is where staff add the kinds of ticket — a name, a
price and the days it covers — and work the gate: every ticket in a list with
a **Paid** and a **Used** tick-box each, and a lookup by the code the guest
shows.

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
│   ├── layout/       # SiteHeader, RootLayout, BrandMark, Canopy, TreeLine, …
│   ├── lost/         # the 404 text adventure
│   ├── offerings/    # the "In the Wood" cards and their symbols
│   └── ui/          # shadcn/ui components (generated, do not edit by hand)
├── config/
│   ├── lost-adventure.ts # the scenes of the 404 adventure
│   ├── navigation.ts # nav items and their runes
│   ├── offerings.ts  # the festival offerings on the landing page
│   └── site.ts       # site metadata, plus derived days and year
├── hooks/
│   ├── use-api.ts    # typed fetch with loading and error state
│   ├── use-bands.ts  # the lineup, built on use-api
│   └── use-lost-adventure.ts # the state of the 404 walk
├── lib/
│   ├── api.ts        # typed API client
│   ├── env.ts        # typed access to VITE_* environment variables
│   └── utils.ts      # `cn()` class-name helper
├── pages/            # one file per route
├── router.tsx        # the route table
├── index.css         # Tailwind + shadcn theme tokens, Metrausch palette
├── main.tsx
└── vite-env.d.ts     # ImportMetaEnv typing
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

festivalDays // → Thu 27 May, Fri 28 May, Sat 29 May
festivalYearRoman // → 'MMXXVII'
festivalTagline // → '3 days. One sacred ground. Pure electronic music.'
```

`dates.end` is the morning the festival breaks up, not a day of its own — a
festival from the 27th to the 30th runs three days and ends at dawn on the
30th. This matches the three day passes in the backend's `TicketType` enum.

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
