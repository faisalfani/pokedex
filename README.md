## Pokedex – Modern Pokémon Database

This is a small but production-style Pokédex built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.  
It talks to the Pokémon API via GraphQL and focuses on clean architecture, good DX, and a smooth UI.

---

## ✨ What you can do

### 📋 Pokémon List
- Browse a grid of Pokémon cards (mobile → desktop responsive)
- Search by name with instant filtering
- Infinite loading (scroll sentinel + “load more”)
- Type‑based card colors (Fire, Water, Grass, etc.)
- Skeleton loading states and graceful error messages

### 🔍 Pokémon Detail
- One-page detail view with:
  - ID, name, artwork, types
  - Height, weight, and key info chips
  - Base stats radar chart + detailed stat bars
- Type‑themed header and layout that matches the list
- Loading skeleton that mirrors the final layout
- Clear “not found” and error states

---

## 🛠 Tech Stack (short notes)

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript 5 (strict)
- **Styling**: Tailwind CSS v4 + custom `type-*` classes for Pokémon types
- **Data**: GraphQL (PokeAPI) via `graphql-request`
- **Fetching & cache**: React Query (`@tanstack/react-query`)
- **Charts**: ApexCharts (`react-apexcharts`) for the base stats radar

---

## 📦 Folder structure (short notes)

- **app/** – Routes and page shells  
  - `app/page.tsx` – Home Pokédex list  
  - `app/pokemon/[name]/page.tsx` – Pokémon detail  
  - Route-level `loading.tsx`, `error.tsx`, `not-found.tsx`  
  - Global layout and styles (`layout.tsx`, `globals.css`)

- **components/** – Reusable UI building blocks  
  - `components/ui/` – Low-level primitives (e.g. `Skeleton`)  
  - `components/layout/` – Layout helpers and providers  
  - `components/features/pokemon/` – Pokédex UI (cards, list, search, detail pieces, charts, skeletons)

- **features/** – Domain logic (no UI)  
  - `features/pokemon/types/` – Pokémon domain types  
  - `features/pokemon/api/` – GraphQL queries and API wrappers  
  - `features/pokemon/hooks/` – React Query hooks (`usePokemonList`, `usePokemonDetail`, `usePokemonNames`, …)  
  - `features/pokemon/utils/` – Pure helpers/formatters

- **lib/** – Shared infrastructure  
  - `lib/graphql/` – GraphQL client setup  
  - `lib/react-query/` – React Query client + provider  
  - `lib/typeColors.ts` – Maps Pokémon type → Tailwind `type-*` classes

- **styles/** – Global styles and Tailwind layers  
- **config & tooling** – `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `.nvmrc`, etc.

---

## 🚀 Getting started

```bash
# Use the project Node version
nvm use

# Install dependencies
npm install

# Start dev server
npm run dev   # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

---

## 💡 Architecture & patterns

- **Feature‑based structure** – `features/pokemon` owns types, API, hooks, and utils.
- **Clean data layer** – All GraphQL queries live in `features/**/api/*Queries.ts`;  
  request functions live in `features/**/api/*Api.ts`;  
  components only talk to custom hooks (`usePokemonList`, `usePokemonDetail`, etc.).
- **Presentational components** – UI components receive typed props and avoid data fetching.
- **Type safety** – Shared domain types in `features/pokemon/types`; no `any`.
- **Loading & errors** – Skeleton components and friendly error UIs at both page and feature level.
- **Theming** – Centralized type→color mapping in `lib/typeColors.ts`, implemented as Tailwind `type-*` classes.

---

## 🌐 API & data flow

- Data source: Pokémon GraphQL endpoint (PokeAPI beta)
- Flow example:

```text
Page (app/page.tsx)
  └── PokemonList component
        └── usePokemonList hook
              └── pokemonApi.fetchPokemonList()
                    └── pokemonQueries.GET_POKEMON_LIST (GraphQL)

Detail page (app/pokemon/[name]/page.tsx)
  └── usePokemonDetail hook
        └── pokemonApi.fetchPokemonDetail()
              └── pokemonQueries.GET_POKEMON_DETAIL
```

React Query handles caching, deduping, and background refetches; components just render `loading`, `error`, or data states.

---

## 📱 Responsive behavior

- Mobile: 2‑column grid, stacked search, full‑width cards
- Tablet: 3–4 columns
- Desktop: 5–6 columns within a centered max‑width container

---

## 📝 License

MIT – free to use, learn from, and adapt.

---
Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS.