# iGnosis Listings Manager

Production-ready React + TypeScript implementation of the iGnosis Frontend Assignment. The UI is fully powered by MSW so it runs offline with deterministic data, while still exercising realistic data-loading patterns (search, filters, pagination, sorting, details view).

---

## 🚀 Quick Start

```bash
nvm use        # optional but recommended – Node 22.x
yarn install
npx msw init public --save   # only required once to place the worker script
yarn dev
```

Visit http://localhost:5173. MSW automatically boots in dev through `src/mocks/browser.ts`.

### Available scripts

- `yarn dev` – Vite dev server with MSW
- `yarn build` – production build
- `yarn preview` – preview build output
- `yarn test` / `yarn test:ci` – Vitest + Testing Library suite

---

## 🧱 Architecture Overview

```
src/
├── api/               // Fetch helpers for MSW endpoints
├── components/        // Pure UI building blocks (Card, Toolbar, Pagination)
├── hooks/             // Data hooks (useProducts, useProductDetails)
├── mocks/             // MSW server config + product dataset
├── pages/             // Route-level containers
├── tests/             // Vitest integration tests
└── types/             // Shared TypeScript contracts
```

- **Routing**: React Router v6 with `/products` and `/products/:id`, plus `/` redirect.
- **Styling**: TailwindCSS for rapid, responsive design. Shared brand palette lives in `tailwind.config.ts`.
- **State**: Local React state for UI controls; asynchronous data encapsulated inside hooks to keep pages declarative.
- **MSW**: Browser worker started in `main.tsx` (dev only) and server bootstrapped for tests in `vitest.setup.ts`.

---

## 🔌 Hooks Architecture

### `useProducts`

- Inputs: `{ query, category, page, limit, sort }`
- Internally memoizes a reload key to power manual refetches (used by the Retry button).
- Returns `{ data, total, loading, error, refetch }`.
- Cancels in-flight requests via `AbortController` to avoid race conditions when rapidly typing in search or switching filters.

### `useProductDetails`

- Input: `id` from the route.
- Mirrors loading + error semantics from `useProducts`, ensuring details page can display skeletons, error messaging, or data.

Both hooks isolate fetch logic from presentation components, making them easy to test in isolation or swap for real APIs later.

---

## 🔍 Search, Filter, Sorting & Pagination Logic

- **Search**: Debounce-free to keep UX snappy; every keystroke issues a new query after resetting to page 1.
- **Category filter**: Dropdown is pre-seeded with curated categories while also merging server-provided ones to stay resilient to dataset changes.
- **Sorting**: Implemented server-side via query string (`sort=name-asc | price-asc | default`). Toolbar dropdown controls the value.
- **Pagination**: `Pagination` component computes derived labels (`Showing x–y of total`). Prev/Next buttons disable appropriately when at boundaries or when no data exists.
- **Empty/Error/Loading** states: Products grid area handles all three; skeleton grid for loading, inline retry for errors, centered message for empty responses. Details page mirrors the same patterns.

---

## 🧪 Testing Strategy

`src/tests/products.test.tsx` exercises the Products flow end-to-end with MSW:

- renders initial list content
- ensures typing in the search field filters the results
- asserts that loading skeletons render before fetch resolves

With more time, I would add coverage for pagination, sorting, and the details view, as well as snapshot-like assertions for accessibility attributes.

---

## 🤝 Trade-offs & Decisions

- **Local state over global store**: Requirements are scoped to a single page + details view, so introducing Redux/Zustand would add complexity without tangible benefit. Hooks give us modularity without over-engineering.
- **Immediate search**: No debounce keeps implementation simple and responsive for small datasets. Real APIs might need debouncing or server-side caching.
- **Static category list**: Toolbar ships with curated categories but augments from current selection to stay resilient. A dedicated `/categories` endpoint would be ideal in production.
- **MSW-only data**: The fetching layer is intentionally small. In production, I would add error boundaries, retry policies, and analytics logging.

---

## ⏭️ Future Enhancements

If the assignment allowed more time I would:

1. Add optimistic UI for stock toggles or inline editing.
2. Extend sorting to include price desc, date added, or custom business metrics.
3. Implement URL state sync (query params) so filters are shareable/bookmarkable.
4. Layer in visual regression tests and accessibility checks (axe-core).
5. Create a component library of primitives (buttons, inputs) to reuse across screens.

---

Made with ❤️ using React 19, Vite, Tailwind, and MSW.
