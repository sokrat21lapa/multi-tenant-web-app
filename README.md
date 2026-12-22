# Multi-tenant web app

One Vue codebase that ships as several separately branded apps. A shared **core** holds the product, and each tenant has a small **overlay** folder with only the files that differ.

[Vue 3](https://vuejs.org) · [TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) · [Tailwind CSS 4](https://tailwindcss.com) · [Pinia](https://pinia.vuejs.org) · [Vue Router](https://router.vuejs.org) · [Vue I18n](https://vue-i18n.intlify.dev)

| `pnpm dev acme`                          | `pnpm dev globex`                                 | `pnpm dev initech`                                       |
| ---------------------------------------- | ------------------------------------------------- | -------------------------------------------------------- |
| ![Acme dashboard](docs/acme.png)         | ![Globex dashboard](docs/globex.png)              | ![Initech dashboard](docs/initech.png)                   |
| Changes only config, theme and languages | Replaces the whole dashboard page, adds dark mode | Swaps one component, adds another, supports Arabic (RTL) |

All three are the same product, signed in as the same user. This repository shows the architecture, so the pages are deliberately simple. Brands, users and data are fictional, and no backend is needed.

I designed and built the original project this is based on, entirely on my own.

## The problem

Several brands need the same product with their own look, languages, features and rules. The usual options hurt over time:

- **One repository per brand:** every fix has to be repeated in each copy, and the copies drift apart.
- **`if (brand === 'x')` in shared code:** each new brand makes every component harder to change safely.

Here, shared code never mentions a tenant. A fix in core reaches every brand, and a tenant's special case stays in that tenant's folder.

## Quick start

Requires Node 20.19 or later and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev:all
```

This starts every tenant side by side:

| Tenant  | URL                   |
| ------- | --------------------- |
| acme    | http://localhost:5173 |
| globex  | http://localhost:5174 |
| initech | http://localhost:5175 |

Sign in with any demo user, then open **About this tenant** to see the active config and which files came from the overlay.

## How it works

An overlay mirrors the folder structure of core. When a file exists in both places, the tenant's version wins.

```
core/src/                              overlays/globex/src/
├── assets/theme.css          ◄─────── ├── assets/theme.css
├── config/tenant/features.ts ◄─────── ├── config/tenant/features.ts
├── pages/Dashboard.vue       ◄─────── └── pages/Dashboard.vue
├── pages/Orders.vue                   (not in the overlay, so core's file is used)
└── ...
```

Core imports everything through `@/`, for example `@/pages/Dashboard.vue`, and does not know which version it gets.

```mermaid
flowchart LR
  I["import '@/pages/Dashboard.vue'"] --> Q{"Does the tenant's overlay have this file?"}
  Q -- yes --> O["overlays/globex/src/pages/Dashboard.vue"]
  Q -- no --> C["core/src/pages/Dashboard.vue"]
```

The same rule is applied in two ways:

- **Development resolves files virtually.** A small [Vite plugin](scripts/lib/overlay-plugin.mjs) hooks into `resolveId` and picks the right file for each import. Nothing is copied, so hot reload works for core and overlay files alike.
- **Production merges files physically.** The [build script](scripts/build.mjs) copies core to a temporary folder, copies the overlay on top, and builds the result as an ordinary Vite app into `dist/<tenant>`. Add `--keep-temp` to inspect the exact source that was built.

A [test](tests/overlay.test.ts) compares both for every file of every tenant, so development and production cannot drift apart.

## What a tenant can change

| To change                           | Override                                               | Example   |
| ----------------------------------- | ------------------------------------------------------ | --------- |
| Colors, font, corner radius         | `src/assets/theme.css`                                 | all       |
| Logo, favicon                       | `public/`                                              | all       |
| Name and contact details            | `src/config/tenant/brand.ts`                           | all       |
| Feature switches                    | `src/config/tenant/features.ts`                        | `globex`  |
| Pages that are switched off         | `src/config/tenant/routes/disabledRoutes.ts`           | `acme`    |
| Permissions needed for a page       | `src/config/tenant/routes/routePermissions.ts`         | `globex`  |
| Countries where a page is available | `src/config/tenant/routes/routeCountryRestrictions.ts` | `initech` |
| Order of the side menu              | `src/config/tenant/routes/menuOrder.ts`                | `globex`  |
| Languages                           | `src/locales/index.ts`                                 | `acme`    |
| Individual texts                    | `src/locales/en.ts`                                    | `initech` |
| A component                         | the same path under `src/components/`                  | `initech` |
| A whole page                        | the same path under `src/pages/`                       | `globex`  |

An override replaces the whole file. To change only part of it, import the original through `@core/`:

```ts
// overlays/initech/src/locales/en.ts
import { en as coreEn } from '@core/locales/en'
import type { Messages } from '@/locales/types'

export const en: Messages = {
  ...coreEn,
  orders: 'Purchases',
}
```

Use `@core/` only for the file you are replacing, and `@/` for everything else.

### Route guards

The page rules are data, and one [router guard](core/src/router/index.ts) applies them in order:

1. Is the page switched off for this tenant? Then it is never registered.
2. Is the user signed in?
3. Does the user have the permissions this tenant asks for?
4. Is the page available in the user's country?

The side menu uses the same check, so it never shows a link the guard would reject. The demo users differ in permissions and country to make this visible: on `initech`, Casey (US) has no Billing page and Morgan (GB) does.

These guards decide what the interface shows. A real backend must enforce the same rules itself.

## What keeps it maintainable

- **Typed contracts:** the types in core define what each config file must export. `pnpm typecheck` checks the app once per tenant, with that tenant's files in place, so an incompatible override fails before it ships.
- **One-way dependencies:** ESLint rejects code in core that imports from an overlay or compares the tenant name.
- **Design tokens:** components use names such as `bg-brand` and `rounded-card`, never fixed colors, so one CSS file re-brands the app.
- **Separate bundles:** a tenant's code, texts and languages are never part of another tenant's build.
- **No registry:** scripts, type checks and tests find tenants by looking in `overlays/`.

### Trade-offs

- Replacing a file means owning it. Later improvements to core's version do not reach that tenant, so prefer a config option or a small component over replacing a page.
- Each tenant is a separate build, so build time grows with the number of tenants. CI runs those builds in parallel.
- The tenant is fixed at build time. If you need to switch tenants at runtime, for example by domain name, this is not the right approach.

## Environment variables

Each tenant has its own `.env`. Without one, the app answers its own requests from a [mock API](core/src/services/mock/adapter.ts).

```sh
cp overlays/acme/.env.example overlays/acme/.env
```

| Variable        | Description                                        |
| --------------- | -------------------------------------------------- |
| `VITE_API_HOST` | Backend base URL. Leave empty to use the mock API. |

`.env` files are git-ignored. Variables that start with `VITE_` end up in the browser bundle, so never put secrets in them.

## Add a tenant

1. Copy the smallest overlay:

   ```sh
   cp -r overlays/acme overlays/umbrella
   ```

2. Edit the brand name, colors and logo, and the title in `index.html`. Delete the files you do not need, and core's version is used instead.
3. Run it with `pnpm dev umbrella`.
4. Add the name to the build matrix in [ci.yml](.github/workflows/ci.yml).

`index.html` and `tsconfig.json` are the only files an overlay must have.

## Commands

| Command                 | What it does                                   |
| ----------------------- | ---------------------------------------------- |
| `pnpm dev <tenant>`     | Starts one tenant on port 5173                 |
| `pnpm dev:all`          | Starts every tenant, each on its own port      |
| `pnpm build <tenant>`   | Builds one tenant into `dist/<tenant>`         |
| `pnpm build:all`        | Builds every tenant                            |
| `pnpm preview <tenant>` | Serves a finished build                        |
| `pnpm typecheck`        | Type-checks the tooling, core and every tenant |
| `pnpm test`             | Runs the unit tests                            |
| `pnpm lint`             | Runs ESLint, including the architecture rules  |

## Project structure

```
core/
  public/               Default static files
  src/
    config/tenant/      Defaults for everything a tenant can configure
    config/shared/      Constants that are the same for every tenant
    router/             Routes and the guard that applies the tenant's rules
    services/           API client, services and the mock API
    ...                 Components, pages, layouts, stores, locales
overlays/
  acme/ globex/ initech/
    index.html          Entry page with the tenant's own meta tags
    public/  src/       Files that replace or extend core
    .env.example
scripts/
  dev.mjs  build.mjs    Entry points for the commands above
  lib/                  Overlay plugin, tenant discovery, shared Vite settings
tests/
```
