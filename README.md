# Orderly — Admin Dashboard (Frontend prototype)

Orderly is a lightweight admin dashboard prototype for a fictional dropshipping store. It's a frontend-only React + Vite app that uses JSON seed files (in `src/data`) and `localStorage` to simulate a backend for CRUD workflows and data exploration.

---

## Quick start 🚀

1. Clone, install, and run:

```bash
git clone https://github.com/timothynguono/orderly
cd orderly
npm install
npm run dev
```

2. Open the URL printed by Vite (usually `http://localhost:5173` or the next available port).

3. Useful commands:

- `npm run dev` — start dev server
- `npm run build` — produce production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run format` — run Prettier

---

## Preview

![Controlly Dashboard Preview](./assets/dashboard-preview.png)

---

## Live UI Demo

![Controlly Dashboard Preview](./assets/demo.gif)

## Key features 

- Responsive dashboard with multiple KPI cards
- Orders: search, filter, sort, detail modal, and pagination (`src/pages/OrdersPage.tsx`)
- Products: CRUD modal, low-stock indicators, and pagination (`src/pages/ProductsPage.tsx`)
- Customers & Suppliers: listings and pagination; suppliers are editable (`src/pages/CustomersPage.tsx`, `src/pages/SuppliersPage.tsx`)
- Charts & analytics using Chart.js (`src/pages/AnalyticsPage.tsx`, `src/components/ChartWrapper.tsx`)

---

## Implementation notes & decisions 🛠️

- The app uses `src/services/mockApi.ts` to load seed data and persist changes to `localStorage`. Replace it with real API calls when connecting to a backend.
- Pagination is client-side and intended for prototyping; swap to server-side pagination for large datasets.
- A handful of files have a file-level `/* eslint-disable @typescript-eslint/no-explicit-any */` to keep the example compact; converting these to strict types is recommended for production.

---

## Developer notes — React hooks used 🧩

- useState: local UI state (page numbers, query, selected rows, modals, theme)
- useEffect: loading mock data on mount, syncing theme to localStorage, initializing charts
- useMemo: memoize filtered/sorted lists and chart datasets
- useRef: Chart canvas and Chart.js instance management

---

## Limitations & caveats ⚠️

- No backend authentication or server-side data persistence (single-user localStorage only).
- Some TypeScript `any` usage remains for brevity — a full refactor to typed models is recommended before production use.
- Pagination is client-side; it will not scale to very large datasets without API changes.

---

## Where this is useful 💡

- Rapid prototyping and design validation for admin tooling
- Teaching or demoing React + Tailwind + Chart.js workflows
- Starting point for internal MVP once a secure backend is added

---

## Contributing

Contributions are welcome. A few suggestions to keep the codebase tidy:

- Run `npm run lint` and `npm run typecheck` before pushing changes.
- Follow the existing component patterns and prefer small, focused commits.
